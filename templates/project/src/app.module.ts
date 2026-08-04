// src/app.module.ts

import { Module } from '@nestjs/common';
import { HydotiumModule } from 'hydotiumjs';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    HydotiumModule.forRoot({
      modules: {
        auth: true,
        database: true,
        cache: true,
        logging: true,
        rateLimit: true,
        circuitBreaker: true,
        payment: true,
        webhook: true,
      },
      guards: {
        auth: true,
        permissions: true,
        rateLimit: true,
        circuitBreaker: true,
      },
      interceptors: {
        cache: true,
        logging: true,
        audit: true,
        validation: true,
      },
      database: {
        type: 'mysql',
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 3306,
        username: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        database: process.env.DB_NAME || 'hydotium',
        synchronize: false,
        logging: false,
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}