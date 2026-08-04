// src/app.controller.ts

import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import {
  Auth,
  Public,
  Roles,
  Permissions,
  RateLimit,
  Cache,
  Audit,
  BusinessHours,
  Logging,
  Monitor,
  ApiVersion,
  AppService,
} from 'hydotiumjs';

@Controller()
@Logging({ level: 'info' })
@Monitor({ tags: { service: 'app' } })
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Public()
  @Get('health')
  @Cache({ ttl: 30 })
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      version: '1.0.0',
      framework: 'HydotiumJS',
    };
  }

  @Auth()
  @Get('profile')
  @Cache({ ttl: 60 })
  @AuditView('profile')
  getProfile() {
    return this.appService.getProfile();
  }

  @Roles('admin')
  @BusinessHours()
  @RateLimit({ windowMs: 60, max: 10 })
  @Post('users')
  @AuditCreate('user')
  @ApiVersion({ version: '2.0' })
  createUser(@Body() data: any) {
    return this.appService.createUser(data);
  }

  @Permissions('user_update')
  @Put('users/:id')
  @AuditUpdate('user')
  updateUser(@Param('id') id: string, @Body() data: any) {
    return this.appService.updateUser(id, data);
  }

  @Permissions('user_delete')
  @Delete('users/:id')
  @AuditDelete('user')
  deleteUser(@Param('id') id: string) {
    return this.appService.deleteUser(id);
  }

  @Public()
  @Get('public')
  getPublicData() {
    return this.appService.getPublicData();
  }

  @Public()
  @Get('slow')
  @RateLimit({ windowMs: 60, max: 5 })
  @SlowThreshold(1000)
  async getSlowData() {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { message: 'Slow data' };
  }
}