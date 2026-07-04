import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { Server } from 'node:http';
import { ConfigService } from '@nestjs/config';
import { HealthController } from '../src/modules/health/health.controller';
import { PrismaService } from '../src/database/prisma.service';
import { RedisService } from '../src/infrastructure/redis/redis.service';
import { QueueService } from '../src/infrastructure/queue/queue.service';

describe('Health API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module = await Test.createTestingModule({
      controllers: [HealthController],
      providers: [
        { provide: PrismaService, useValue: { $queryRaw: jest.fn().mockResolvedValue([{ ok: 1 }]) } },
        { provide: RedisService, useValue: { ping: jest.fn().mockResolvedValue(true) } },
        { provide: QueueService, useValue: { health: jest.fn().mockResolvedValue({ enabled: false, status: 'disabled' }) } },
        {
          provide: ConfigService,
          useValue: {
            get: jest.fn((key: string, fallback?: unknown) =>
              key === 'app.environment' ? 'test' : fallback,
            ),
          },
        },
      ],
    }).compile();
    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => app.close());

  it('reports application, database and Redis readiness', async () => {
    const response = await request(app.getHttpServer() as Server).get('/health').expect(200);
    expect(response.body).toMatchObject({
      status: 'ok',
      application: 'up',
      database: 'up',
      redis: 'up',
      environment: 'test',
    });
  });
});
