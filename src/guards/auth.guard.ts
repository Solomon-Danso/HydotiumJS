// src/guards/auth.guard.ts

import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import {
  AUTH_KEY,
  PUBLIC_KEY,
  ROLES_KEY,
  USER_TYPES_KEY,
  AuthOptions,
} from '../decorators/auth.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    // Check if route is public
    const isPublic = this.reflector.get<boolean>(PUBLIC_KEY, context.getHandler());
    if (isPublic) {
      return true;
    }

    // Get auth options
    const authOptions = this.reflector.get<AuthOptions>(AUTH_KEY, context.getHandler());

    // Check for authorization header
    const authHeader = request.headers.authorization;
    if (!authHeader) {
      throw new UnauthorizedException('No authorization token provided');
    }

    const token = authHeader.replace('Bearer ', '');
    if (!token) {
      throw new UnauthorizedException('Invalid authorization token');
    }

    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.configService.get<string>('JWT_SECRET'),
      });

      // Attach user to request
      request.user = {
        id: payload.sub || payload.userId,
        email: payload.email,
        username: payload.username,
        userType: payload.userType || 'employee',
        companyId: payload.companyId,
        roles: payload.roles || [],
        permissions: payload.permissions || [],
        isActive: payload.isActive !== false,
        isVerified: payload.isVerified !== false,
        mfaEnabled: payload.mfaEnabled || false,
      };

      // Check roles
      const requiredRoles = this.reflector.get<string[]>(ROLES_KEY, context.getHandler()) || authOptions?.roles || [];
      if (requiredRoles.length > 0) {
        const hasRole = requiredRoles.some(role => request.user.roles.includes(role));
        if (!hasRole) {
          throw new ForbiddenException('Insufficient roles');
        }
      }

      // Check user types
      const requiredUserTypes = this.reflector.get<string[]>(USER_TYPES_KEY, context.getHandler()) || authOptions?.userTypes || [];
      if (requiredUserTypes.length > 0) {
        const hasUserType = requiredUserTypes.includes(request.user.userType);
        if (!hasUserType) {
          throw new ForbiddenException('Invalid user type');
        }
      }

      return true;
    } catch (error) {
      if (error instanceof ForbiddenException) {
        throw error;
      }
      throw new UnauthorizedException('Invalid or expired token');
    }
  }
}