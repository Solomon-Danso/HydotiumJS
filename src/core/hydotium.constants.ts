// src/core/hydotium.constants.ts

export const HydotiumConfig = {
  VERSION: '1.0.0',
  NAME: 'HydotiumJS',
  DESCRIPTION: 'Enterprise-grade NestJS framework',
  AUTHOR: 'Hydot Technologies',
  LICENSE: 'MIT',
};

export const HydotiumConstants = {
  // Module names
  AUTH_MODULE: 'HydotiumAuthModule',
  DATABASE_MODULE: 'HydotiumDatabaseModule',
  CACHE_MODULE: 'HydotiumCacheModule',
  LOGGING_MODULE: 'HydotiumLoggingModule',

  // Decorator keys
  AUTH_KEY: 'hydotium:auth',
  PUBLIC_KEY: 'hydotium:public',
  ROLES_KEY: 'hydotium:roles',
  USER_TYPES_KEY: 'hydotium:userTypes',
  PERMISSIONS_KEY: 'hydotium:permissions',
  RATE_LIMIT_KEY: 'hydotium:rateLimit',
  CIRCUIT_BREAKER_KEY: 'hydotium:circuitBreaker',

  // Defaults
  DEFAULT_PORT: 3000,
  DEFAULT_JWT_EXPIRES_IN: '7d',
  DEFAULT_CACHE_TTL: 60,
  DEFAULT_RATE_LIMIT_WINDOW: 60,
  DEFAULT_RATE_LIMIT_MAX: 100,

  // Messages
  APP_READY: 'HydotiumJS is ready! 🚀',
  SHUTDOWN: 'HydotiumJS is shutting down... 👋',
};