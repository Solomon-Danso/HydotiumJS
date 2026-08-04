// src/index.ts

// =============================================
// CORE
// =============================================
export { HydotiumModule } from './core/hydotium.module';
export { HydotiumFactory } from './core/hydotium.factory';
export { HydotiumContext } from './core/hydotium.context';
export { HYdotiumConstants, HydotiumConfig } from './core/hydotium.constants';

// =============================================
// DECORATORS - All preconfigured
// =============================================
export {
  // Authentication
  Auth,
  Public,
  Roles,
  UserTypes,
  Authenticated,
  // Permissions
  Permissions,
  CheckPermissions,
  PermissionsAny,
  PermissionsAll,
  Can,
  // Rate Limiting
  RateLimit,
  StrictRateLimit,
  PaymentRateLimit,
  AdminRateLimit,
  WebhookRateLimit,
  // Circuit Breaker
  CircuitBreaker,
  PaymentCircuitBreaker,
  ExternalAPICircuitBreaker,
  // Geo Restriction
  GeoRestrict,
  AllowCountries,
  BlockCountries,
  AllowContinents,
  // Host Restriction
  HostRestrict,
  AllowIPs,
  AllowInternal,
  AllowHosts,
  // Credential
  Credential,
  APIKey,
  PaymentKey,
  WebhookKey,
  // Cache
  Cache,
  ShortCache,
  MediumCache,
  LongCache,
  NoCache,
  // Audit
  Audit,
  AuditCreate,
  AuditUpdate,
  AuditDelete,
  AuditView,
  SkipAudit,
  // Validation
  Validate,
  // Payment
  PaymentRequired,
  RequirePlan,
  RequireFeatures,
  FeatureGate,
  FreeTier,
  // Request Limiter
  ConcurrentLimit,
  Mutex,
  ModerateConcurrency,
  // Device Restriction
  DeviceRestrict,
  MobileOnly,
  DesktopOnly,
  iOSOnly,
  AndroidOnly,
  // Time Restriction
  TimeRestrict,
  BusinessHours,
  WeekendOnly,
  OffHours,
  // Tenant Restriction
  TenantRestrict,
  EnterpriseOnly,
  // Retry
  Retry,
  RetryExponential,
  NoRetry,
  // Idempotency
  Idempotent,
  PaymentIdempotent,
  // Monitoring
  Monitor,
  SlowThreshold,
  Performance,
  // Security
  SecurityHeaders,
  CSP,
  Cors,
  // Webhook
  Webhook,
  WebhookEvents,
  UnsafeWebhook,
  // Logging
  Logging,
  DebugLog,
  SilentLog,
  LogLevel,
  // Versioning
  ApiVersion,
  Deprecated,
} from './decorators';

// =============================================
// GUARDS
// =============================================
export {
  AuthGuard,
  PermissionsGuard,
  RateLimitGuard,
  CircuitBreakerGuard,
  GeoRestrictionGuard,
  HostRestrictionGuard,
  CredentialGuard,
  PaymentGuard,
  WebhookGuard,
  RequestLimiterGuard,
  DeviceRestrictionGuard,
  TimeRestrictionGuard,
  TenantRestrictionGuard,
} from './guards';

// =============================================
// INTERCEPTORS
// =============================================
export {
  CacheInterceptor,
  LoggingInterceptor,
  AuditInterceptor,
  ValidationInterceptor,
  RetryInterceptor,
  IdempotencyInterceptor,
  MonitoringInterceptor,
} from './interceptors';

// =============================================
// MODULES
// =============================================
export {
  AuthModule,
  AuthService,
  JwtStrategy,
  LocalStrategy,
  DatabaseModule,
  BaseRepository,
  CacheModule,
  LoggingModule,
  LoggerService,
  PaymentModule,
  WebhookModule,
} from './modules';

// =============================================
// COMMON - Exceptions
// =============================================
export {
  HydotiumException,
  HydotiumError,
  HydotiumValidationError,
  HydotiumAuthenticationError,
  HydotiumAuthorizationError,
  HydotiumNotFoundError,
  HydotiumConflictError,
  HydotiumRateLimitError,
  HydotiumPaymentError,
} from './common/exceptions';

// =============================================
// COMMON - Responses
// =============================================
export {
  ApiResponse,
  PaginatedResponse,
  SuccessResponse,
  ErrorResponse,
  HydotiumResponse,
} from './common/responses';

// =============================================
// COMMON - Types
// =============================================
export {
  HydotiumConfig,
  HydotiumOptions,
  HydotiumModuleOptions,
  HydotiumGuardOptions,
  HydotiumInterceptorOptions,
  HydotiumDatabaseOptions,
  HydotiumAuthOptions,
  HydotiumCacheOptions,
  HydotiumLoggingOptions,
} from './common/types';

// =============================================
// COMMON - Utils
// =============================================
export { HydotiumLogger } from './common/logger';
export { HydotiumConfigService } from './common/config.service';
export { CryptoUtil } from './common/utils/crypto.util';

// =============================================
// COMMON - Constants
// =============================================
export {
  HTTP_STATUS,
  ERROR_CODES,
  SUCCESS_MESSAGES,
  ERROR_MESSAGES,
  HYdotium_VERSION,
} from './common/constants';

// =============================================
// RE-EXPORT NESTJS (Full NestJS API)
// =============================================
export {
  // Core
  NestFactory,
  NestApplication,
  NestApplicationContext,
  // Common
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Patch,
  Options,
  Head,
  All,
  Body,
  Param,
  Query,
  Headers,
  Req,
  Res,
  Next,
  Request,
  Response,
  Injectable,
  Module,
  Global,
  NestModule,
  MiddlewareConsumer,
  OnModuleInit,
  OnModuleDestroy,
  OnApplicationBootstrap,
  OnApplicationShutdown,
  BeforeApplicationShutdown,
  Inject,
  Optional,
  Scope,
  Logger,
  ConsoleLogger,
  UseGuards,
  UseInterceptors,
  UsePipes,
  UseFilters,
  applyDecorators,
  SetMetadata,
  CustomDecorator,
  createParamDecorator,
  ExecutionContext,
  CallHandler,
  NestInterceptor,
  CanActivate,
  PipeTransform,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  NotFoundException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  InternalServerErrorException,
  ServiceUnavailableException,
  ConflictException,
  NotImplementedException,
  // Types
  Type,
  DynamicModule,
  Provider,
  ModuleMetadata,
} from '@nestjs/common';

// =============================================
// RE-EXPORT PASSPORT
// =============================================
export { PassportModule } from '@nestjs/passport';

// =============================================
// DEFAULT EXPORT
// =============================================
export default {
  HydotiumModule,
  HydotiumFactory,
  HydotiumContext,
};