// src/core/hydotium.factory.ts

import { NestFactory } from '@nestjs/core';
import { INestApplication, ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as helmet from 'helmet';
import compression = require('compression');
import { HydotiumContext } from './hydotium.context';
import { HydotiumConfig } from './hydotium.constants';

export class HydotiumFactory {
  private static logger = new Logger('HydotiumFactory');

  /**
   * Create a HydotiumJS application
   * @param module - The root module of the application
   * @param options - Configuration options
   * @returns INestApplication
   */
  static async create(
    module: any,
    options: {
      cors?: boolean | any;
      globalPrefix?: string;
      port?: number;
      validationPipe?: boolean | any;
      helmet?: boolean | any;
      compression?: boolean | any;
      logger?: any;
      bufferLogs?: boolean;
      forceCloseConnections?: boolean;
    } = {},
  ): Promise<INestApplication> {
    // Create the app
    const app = await NestFactory.create(module, {
      logger: options.logger || this.logger,
      bufferLogs: options.bufferLogs || false,
      forceCloseConnections: options.forceCloseConnections || true,
    });

    // Enable CORS
    if (options.cors !== false) {
      app.enableCors(
        typeof options.cors === 'object'
          ? options.cors
          : {
              origin: '*',
              credentials: true,
              methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
              allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
            },
      );
    }

    // Enable Helmet
    if (options.helmet !== false) {
      app.use(
        helmet.default(
          typeof options.helmet === 'object' ? options.helmet : undefined,
        ),
      );
    }

    // Enable Compression
    if (options.compression !== false) {
      app.use(compression());
    }

    // Global Prefix
    if (options.globalPrefix) {
      app.setGlobalPrefix(options.globalPrefix);
    }

    // Global Validation Pipe
    if (options.validationPipe !== false) {
      const pipeOptions =
        typeof options.validationPipe === 'object' ? options.validationPipe : {};
      app.useGlobalPipes(
        new ValidationPipe({
          whitelist: true,
          transform: true,
          forbidNonWhitelisted: true,
          transformOptions: {
            enableImplicitConversion: true,
          },
          ...pipeOptions,
        }),
      );
    }

    // Set context
    HydotiumContext.setApplication(app);

    // Get port from config or options
    const configService = app.get(ConfigService);
    const port = options.port || configService.get('PORT', 3000);

    // Start the app
    await app.listen(port);

    this.logger.log(`🚀 HydotiumJS v${HydotiumConfig.VERSION} running on: http://localhost:${port}`);
    this.logger.log(`📚 Environment: ${configService.get('NODE_ENV', 'development')}`);

    // Log all registered routes
    const server = app.getHttpServer();
    const router = server._events?.request?.router;
    if (router) {
      const routes = router.stack
        .filter((layer: any) => layer.route)
        .map((layer: any) => ({
          method: Object.keys(layer.route.methods).join(',').toUpperCase(),
          path: layer.route.path,
        }));
      this.logger.log(`📋 Routes registered: ${routes.length}`);
    }

    // Setup graceful shutdown
    this.setupGracefulShutdown(app);

    return app;
  }

  /**
   * Setup graceful shutdown
   */
  private static setupGracefulShutdown(app: INestApplication): void {
    const signals: NodeJS.Signals[] = ['SIGTERM', 'SIGINT'];

    signals.forEach((signal) => {
      process.on(signal, async () => {
        this.logger.log(`Received ${signal}, shutting down gracefully...`);
        try {
          await app.close();
          this.logger.log('Application closed successfully');
          process.exit(0);
        } catch (error) {
          this.logger.error(`Error during shutdown: ${error.message}`);
          process.exit(1);
        }
      });
    });
  }

  /**
   * Create a microservice application
   */
  static async createMicroservice(
    module: any,
    options: {
      transport?: any;
      options?: any;
      logger?: any;
    } = {},
  ): Promise<INestApplication> {
    const app = await NestFactory.createMicroservice(module, {
      transport: options.transport || 0, // TCP
      options: options.options || {
        host: '0.0.0.0',
        port: 3001,
      },
      logger: options.logger || this.logger,
    });

    HydotiumContext.setApplication(app);

    await app.listen();

    this.logger.log(`🚀 HydotiumJS Microservice running on port ${options.options?.port || 3001}`);

    return app;
  }
}