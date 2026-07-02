import 'reflect-metadata';
import { Logger, ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import helmet from 'helmet';
import type { Express } from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
    rawBody: true,
  });
  const config = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  if (config.get<boolean>('app.trustProxy')) {
    const express = app.getHttpAdapter().getInstance() as Express;
    express.set('trust proxy', 1);
  }
  app.use(helmet());
  app.enableCors({
    origin: config.getOrThrow<string[]>('app.webOrigins'),
    credentials: true,
    methods: ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Idempotency-Key', 'X-Device-Id', 'X-Request-Id'],
    exposedHeaders: ['X-Request-Id', 'RateLimit-Limit', 'RateLimit-Remaining', 'RateLimit-Reset'],
    maxAge: 86400,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
      stopAtFirstError: false,
    }),
  );
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: config.get<string>('app.version', '1'),
  });
  app.setGlobalPrefix(config.get<string>('app.prefix', 'api'), {
    exclude: ['health', 'health/live'],
  });
  app.enableShutdownHooks();

  if (config.get<boolean>('swagger.enabled', true)) {
    const swagger = new DocumentBuilder()
      .setTitle(config.get<string>('app.name', 'Blossom Baby API'))
      .setDescription('Identity and backend core for Blossom Baby web and future mobile clients.')
      .setVersion('1.0')
      .addBearerAuth()
      .addServer('/api/v1', 'Current API version')
      .build();
    SwaggerModule.setup(
      config.get<string>('swagger.path', 'docs'),
      app,
      SwaggerModule.createDocument(app, swagger),
      {
        customSiteTitle: 'Blossom Baby API Documentation',
        jsonDocumentUrl: `${config.get<string>('swagger.path', 'docs')}/openapi.json`,
      },
    );
  }

  const port = config.get<number>('app.port', 3000);
  await app.listen(port, '0.0.0.0');
  logger.log(`API listening on ${config.get<string>('app.url')}`);
}

void bootstrap();
