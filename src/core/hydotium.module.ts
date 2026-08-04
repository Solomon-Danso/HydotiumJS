// src/core/hydotium.module.ts

import { Module, Global, DynamicModule, Provider } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

// Modules
import { DatabaseModule } from '../modules/database/database.module';
import { CacheModule } from '../modules/cache/cache.module';
import { LoggingModule } from '../modules/logging/logging.module';
import { AuthModule } from '../modules/auth/auth.module';
import { PaymentModule } from '../modules/payment/payment.module';
import { WebhookModule } from '../modules/webhook/webhook.module';

// Guards
import { AuthGuard } from '../guards/auth.guard';
import { PermissionsGuard } from '../guards/permissions.guard';
import { RateLimitGuard } from '../guards/rate-limit.guard';
import { CircuitBreakerGuard } from '../guards/circuit-breaker.guard';

// Interceptors
import { CacheInterceptor } from '../interceptors/cache.interceptor';
import { LoggingInterceptor } from '../interceptors/logging.interceptor';
import { AuditInterceptor } from '../interceptors/audit.interceptor';
import { ValidationInterceptor } from '../interceptors/validation.interceptor';

// Types
import { HydotiumOptions, HydotiumGuardOptions, HydotiumInterceptorOptions } from '../common/types';

@Global()
@Module({})
export class HydotiumModule {
  static forRoot(options: HydotiumOptions = {}): DynamicModule {
    const providers: Provider[] = [];
    const imports: any[] = [];
    const exports: any[] = [];

    // Config Module
    imports.push(
      ConfigModule.forRoot({
        isGlobal: true,
        envFilePath: options.envFilePath || '.env',
      }),
    );

    // Passport Module
    imports.push(PassportModule.register({ defaultStrategy: 'jwt' }));
    exports.push(PassportModule);

    // JWT Module
    imports.push(
      JwtModule.registerAsync({
        imports: [ConfigModule],
        useFactory: async (configService: ConfigService) => ({
          secret: configService.get<string>('JWT_SECRET', 'hydotium-secret'),
          signOptions: {
            expiresIn: configService.get<string>('JWT_EXPIRES_IN', '7d'),
          },
        }),
        inject: [ConfigService],
      }),
    );
    exports.push(JwtModule);

    // Enable modules based on options
    if (options.modules?.database !== false) {
      imports.push(DatabaseModule.forRoot(options.database));
      exports.push(DatabaseModule);
    }

    if (options.modules?.cache !== false) {
      imports.push(CacheModule);
      exports.push(CacheModule);
    }

    if (options.modules?.logging !== false) {
      imports.push(LoggingModule);
      exports.push(LoggingModule);
    }

    if (options.modules?.auth !== false) {
      imports.push(AuthModule);
      exports.push(AuthModule);
    }

    if (options.modules?.payment !== false) {
      imports.push(PaymentModule);
      exports.push(PaymentModule);
    }

    if (options.modules?.webhook !== false) {
      imports.push(WebhookModule);
      exports.push(WebhookModule);
    }

    // Global Guards
    const guardOptions: HydotiumGuardOptions = options.guards || {};
    if (guardOptions.auth !== false) {
      providers.push({ provide: APP_GUARD, useClass: AuthGuard });
    }
    if (guardOptions.permissions !== false) {
      providers.push({ provide: APP_GUARD, useClass: PermissionsGuard });
    }
    if (guardOptions.rateLimit !== false) {
      providers.push({ provide: APP_GUARD, useClass: RateLimitGuard });
    }
    if (guardOptions.circuitBreaker !== false) {
      providers.push({ provide: APP_GUARD, useClass: CircuitBreakerGuard });
    }

    // Global Interceptors
    const interceptorOptions: HydotiumInterceptorOptions = options.interceptors || {};
    if (interceptorOptions.cache !== false) {
      providers.push({ provide: APP_INTERCEPTOR, useClass: CacheInterceptor });
    }
    if (interceptorOptions.logging !== false) {
      providers.push({ provide: APP_INTERCEPTOR, useClass: LoggingInterceptor });
    }
    if (interceptorOptions.audit !== false) {
      providers.push({ provide: APP_INTERCEPTOR, useClass: AuditInterceptor });
    }
    if (interceptorOptions.validation !== false) {
      providers.push({ provide: APP_INTERCEPTOR, useClass: ValidationInterceptor });
    }

    // Global Validation Pipe
    providers.push({
      provide: APP_PIPE,
      useFactory: () => new ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
        transformOptions: {
          enableImplicitConversion: true,
        },
      }),
    });

    return {
      module: HydotiumModule,
      imports,
      providers,
      exports,
    };
  }
}