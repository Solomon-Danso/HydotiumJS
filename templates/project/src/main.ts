// src/main.ts

import { HydotiumFactory } from 'hydotiumjs';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await HydotiumFactory.create(AppModule, {
    cors: {
      origin: '*',
      credentials: true,
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'Authorization'],
    },
    globalPrefix: 'api',
    validationPipe: {
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    },
    helmet: {
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    },
    compression: true,
  });

  // Custom middleware can be added here
  // app.use(...);

  // Graceful shutdown is handled by HydotiumFactory

  // The app is already running
}

bootstrap().catch((error) => {
  console.error('Failed to start application:', error);
  process.exit(1);
});