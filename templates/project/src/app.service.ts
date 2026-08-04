// src/app.service.ts

import { Injectable } from '@nestjs/common';
import { HydotiumLogger } from 'hydotiumjs';

@Injectable()
export class AppService {
  private readonly logger = new HydotiumLogger(AppService.name);

  getProfile(): any {
    this.logger.log('Getting user profile');
    return {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      roles: ['user'],
      permissions: ['profile:view'],
    };
  }

  createUser(data: any): any {
    this.logger.log(`Creating user: ${data.email}`);
    return {
      message: 'User created successfully',
      user: {
        id: Date.now(),
        ...data,
      },
    };
  }

  updateUser(id: string, data: any): any {
    this.logger.log(`Updating user: ${id}`);
    return {
      message: 'User updated successfully',
      user: { id, ...data },
    };
  }

  deleteUser(id: string): any {
    this.logger.log(`Deleting user: ${id}`);
    return {
      message: 'User deleted successfully',
      userId: id,
    };
  }

  getPublicData(): any {
    return {
      message: 'Public data',
      timestamp: new Date().toISOString(),
    };
  }
}