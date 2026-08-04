// src/core/hydotium.context.ts

import { INestApplication, Logger } from '@nestjs/common';

export class HydotiumContext {
  private static app: INestApplication;
  private static logger = new Logger('HydotiumContext');

  /**
   * Set the application instance
   */
  static setApplication(app: INestApplication): void {
    this.app = app;
    this.logger.log('Application context initialized');
  }

  /**
   * Get the application instance
   */
  static getApplication(): INestApplication {
    if (!this.app) {
      throw new Error('Application not initialized. Call setApplication first.');
    }
    return this.app;
  }

  /**
   * Get a service from the application
   */
  static get<T>(token: any): T {
    return this.app.get(token);
  }

  /**
   * Get a service from the application (async)
   */
  static getAsync<T>(token: any): Promise<T> {
    return this.app.get(token);
  }

  /**
   * Check if the application is initialized
   */
  static isInitialized(): boolean {
    return !!this.app;
  }

  /**
   * Shutdown the application
   */
  static async shutdown(): Promise<void> {
    if (this.app) {
      await this.app.close();
      this.logger.log('Application shut down successfully');
    }
  }

  /**
   * Get the application URL
   */
  static getUrl(): string {
    const server = this.app?.getHttpServer();
    if (!server) {
      return '';
    }
    const address = server.address();
    if (typeof address === 'string') {
      return address;
    }
    if (address?.address && address?.port) {
      const host = address.address === '::' ? 'localhost' : address.address;
      return `http://${host}:${address.port}`;
    }
    return '';
  }

  /**
   * Get the application port
   */
  static getPort(): number {
    const server = this.app?.getHttpServer();
    if (!server) {
      return 0;
    }
    const address = server.address();
    if (typeof address === 'string') {
      return 0;
    }
    return address?.port || 0;
  }
}
