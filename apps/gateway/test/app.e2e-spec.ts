import { Test } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { GatewayModule } from '../src/gateway.module';

describe('Auth E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [GatewayModule],
    }).compile();

    app = moduleRef.createNestApplication();
    await app.init();
  });

  it('register + login + protected users', async () => {
    await request(app.getHttpServer())
      .post('/auth/register')
      .send({ email: 'a@b.com', password: '1234', name: 'John' })
      .expect(201);

    const login = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: 'a@b.com', password: '1234' })
      .expect(200);

    const token = login.body.accessToken;

    const res = await request(app.getHttpServer())
      .get('/auth/users')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);

    expect(res.body.length).toBeGreaterThan(0);
  });

  afterAll(async () => {
    await app.close();
  });
});
