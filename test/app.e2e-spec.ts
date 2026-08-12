import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('LogsController (e2e)', () => {
  let app: INestApplication<App>;
  const token = process.env.AUTH_TOKEN ?? 'credix-logs-secret';

  beforeEach(async () => {
    process.env.AUTH_TOKEN = token;
    process.env.DATABASE_PATH = './data/test-logs.sqlite';

    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('POST /logs/:identifier without auth -> 401', () => {
    return request(app.getHttpServer())
      .post('/logs/order-1')
      .send({ level: 'info', message: 'test' })
      .expect(401);
  });

  it('POST /logs/:identifier and GET /logs', async () => {
    await request(app.getHttpServer())
      .post('/logs/order-1')
      .set('Authorization', token)
      .send({ level: 'info', message: 'pago recibido', amount: 100 })
      .expect(201);

    const response = await request(app.getHttpServer())
      .get('/logs')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0].identifier).toBe('order-1');
    expect(response.body[0].data.message).toBe('pago recibido');
  });

  afterEach(async () => {
    await app.close();
  });
});
