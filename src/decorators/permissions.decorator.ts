// src/decorators/permissions.decorator.ts

import { SetMetadata, applyDecorators, UseGuards } from '@nestjs/common';
import { PermissionsGuard } from '../guards/permissions.guard';

export const PERMISSIONS_KEY = 'hydotium:permissions';
export const PERMISSION_CHECK_KEY = 'hydotium:permissionCheck';

export interface PermissionOptions {
  any?: string[];
  all?: string[];
  none?: string[];
  mode?: 'any' | 'all' | 'none';
}

/**
 * Require specific permissions
 * @example
 * @Permissions('sales_create', 'sales_update')
 * @Post('invoices')
 * createInvoice() { ... }
 */
export const Permissions = (...permissions: string[]) => {
  return applyDecorators(
    SetMetadata(PERMISSIONS_KEY, permissions),
    UseGuards(PermissionsGuard),
  );
};

/**
 * Advanced permission checking with options
 * @example
 * @CheckPermissions({ any: ['sales_create', 'sales_update'] })
 * @Post('invoices')
 * createInvoice() { ... }
 */
export const CheckPermissions = (options: PermissionOptions) => {
  return applyDecorators(
    SetMetadata(PERMISSION_CHECK_KEY, options),
    UseGuards(PermissionsGuard),
  );
};

/**
 * Alias for Permissions
 */
export const Can = Permissions;

/**
 * Require ANY of the permissions
 */
export const PermissionsAny = (...permissions: string[]) => {
  return applyDecorators(
    SetMetadata(PERMISSION_CHECK_KEY, { any: permissions, mode: 'any' }),
    UseGuards(PermissionsGuard),
  );
};

/**
 * Require ALL of the permissions
 */
export const PermissionsAll = (...permissions: string[]) => {
  return applyDecorators(
    SetMetadata(PERMISSION_CHECK_KEY, { all: permissions, mode: 'all' }),
    UseGuards(PermissionsGuard),
  );
};