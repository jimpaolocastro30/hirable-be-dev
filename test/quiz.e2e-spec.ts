import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { QuizQuestion } from '../src/quiz/schemas/quiz-question.schema';
import { QuizResponse } from '../src/quiz/schemas/quiz-response.schema';
import { User } from '../src/users/schemas/user.schema';

describe('Quiz (e2e)', () => {
  let app: INestApplication;
  let jwtToken: string;

  const mockUser = {
    _id: 'user123',
    email: 'quiz-e2e@example.com',
    role: 'talent',
  };

  const mockQuestion = {
    _id: 'question123',
    text: 'What is your style?',
    targetRole: 'talent',
    choices: [{ text: 'Remote', tags: ['remote'] }],
  };

  function MockQuizModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'mockId' });
  }
  (MockQuizModel as any).find = jest.fn();
  (MockQuizModel as any).findOne = jest.fn();

  function MockUserModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'user123' });
  }
  (MockUserModel as any).findOne = jest.fn();

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getModelToken(QuizQuestion.name))
      .useValue(MockQuizModel)
      .overrideProvider(getModelToken(QuizResponse.name))
      .useValue(MockQuizModel)
      .overrideProvider(getModelToken(User.name))
      .useValue(MockUserModel)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    const bcrypt = require('bcrypt');
    const hash = await bcrypt.hash('password123', 10);
    (MockUserModel as any).findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ ...mockUser, password: hash }),
    });

    const response = await request(app.getHttpServer())
      .post('/auth/login')
      .send({ email: mockUser.email, password: 'password123' });
    
    jwtToken = response.body.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  it('/quiz/questions (GET)', () => {
    (MockQuizModel as any).find.mockReturnValue({
      exec: jest.fn().mockResolvedValue([mockQuestion]),
    });

    return request(app.getHttpServer())
      .get('/quiz/questions')
      .set('Authorization', `Bearer ${jwtToken}`)
      .expect(200)
      .then((response) => {
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body[0].text).toEqual(mockQuestion.text);
      });
  });

  it('/quiz/response (POST)', () => {
    return request(app.getHttpServer())
      .post('/quiz/response')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send({
        question: '659d1a2b3c4d5e6f7a8b9c0d', // valid mongo id format
        selectedChoiceIndex: 0,
      })
      .expect(201);
  });

  it('/quiz/admin/question (POST)', () => {
    return request(app.getHttpServer())
      .post('/quiz/admin/question')
      .send(mockQuestion)
      .expect(201);
  });
});
