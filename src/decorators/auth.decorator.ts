// src/decorators/auth.decorator.ts

import { SetMetadata, applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../guards/auth.guard';
import { HYdotiumConstants } from '../core/hydotium.constants';

export const AUTH_KEY = HYdotiumConstants.AUTH_KEY;
export const PUBLIC_KEY = HYdotiumConstants.PUBLIC_KEY;
export const ROLES_KEY = HYdotiumConstants.ROLES_KEY;
export const USER_TYPES_KEY = HYdotiumConstants.USER_TYPES_KEY;

export interface AuthOptions {
  required?: boolean;
  userTypes?: string[];
  roles?: string[];
  checkActive?: boolean;
  checkVerified?: boolean;
  checkMFA?: boolean;
}

/**
 * Mark a route as public (no authentication required)
 * @example
 * @Public()
 * @Get('health')
 * healthCheck() { ... }
 */
export const Public = () => SetMetadata(PUBLIC_KEY, true);

/**
 * Mark a route as authenticated (requires valid JWT token)
 * @example
 * @Authenticated()
 * @Get('profile')
 * getProfile() { ... }
 */
export const Authenticated = () => {
  return applyDecorators(
    SetMetadata(AUTH_KEY, { required: true }),
    UseGuards(AuthGuard),
  );
};

/**
 * Full authentication with options
 * @example
 * @Auth({ roles: ['admin'], userTypes: ['super_admin'] })
 * @Post('users')
 * createUser() { ... }
 */
export const Auth = (options: AuthOptions = {}) => {
  const metadata: AuthOptions = {
    required: true,
    ...options,
  };

  return applyDecorators(
    SetMetadata(AUTH_KEY, metadata),
    SetMetadata(ROLES_KEY, options.roles || []),
    SetMetadata(USER_TYPES_KEY, options.userTypes || []),
    UseGuards(AuthGuard),
  );
};

/**
 * Require specific roles
 * @example
 * @Roles('admin', 'manager')
 * @Put('settings')
 * updateSettings() { ... }
 */
export const Roles = (...roles: string[]) => {
  return applyDecorators(
    SetMetadata(ROLES_KEY, roles),
    UseGuards(AuthGuard),
  );
};

/**
 * Require specific user types
 * @example
 * @UserTypes('admin', 'super_admin')
 * @Delete('users/:id')
 * deleteUser() { ... }
 */
export const UserTypes = (...userTypes: string[]) => {
  return applyDecorators(
    SetMetadata(USER_TYPES_KEY, userTypes),
    UseGuards(AuthGuard),
  );
};