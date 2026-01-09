import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { User } from '../src/users/schemas/user.schema';

describe('Auth (e2e)', () => {
  let app: INestApplication;

  const mockUser = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'e2e@example.com',
    password: 'password123',
    role: 'talent',
  };

  // Create a mock model that works as a constructor
  function MockUserModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'mockId' });
  }
  (MockUserModel as any).findOne = jest.fn();
  (MockUserModel as any).create = jest.fn();

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getModelToken(User.name))
      .useValue(MockUserModel)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/auth/signup (POST) - success', () => {
    (MockUserModel as any).findOne.mockReturnValue({ exec: jest.fn().mockResolvedValue(null) });

    return request(app.getHttpServer())
      .post('/auth/signup')
      .send(mockUser)
      .expect(201)
      .then((response) => {
        expect(response.body).toHaveProperty('access_token');
        expect(response.body.user.email).toEqual(mockUser.email);
      });
  });

  it('/auth/signup (POST) - validation error', () => {
    return request(app.getHttpServer())
      .post('/auth/signup')
      .send({ email: 'not-an-email' })
      .expect(400);
  });

  it('/auth/login (POST) - success', async () => {
    const bcrypt = require('bcrypt');
    const hash = await bcrypt.hash('password123', 10);
    
    (MockUserModel as any).findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({
        ...mockUser,
        password: hash,
        _id: 'mockId',
        role: 'talent'
      }),
    });

    return request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: mockUser.email,
        password: 'password123',
      })
      .expect(200)
      .then((response) => {
        expect(response.body).toHaveProperty('access_token');
      });
  });
});
