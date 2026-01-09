import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { QuizQuestion } from '../src/quiz/schemas/quiz-question.schema';
import { QuizResponse } from '../src/quiz/schemas/quiz-response.schema';
import { User } from '../src/users/schemas/user.schema';
import { TalentProfile } from '../src/profiles/schemas/talent-profile.schema';

describe('Quiz Tag Execution (e2e)', () => {
  let app: INestApplication;
  let jwtToken: string;

  const mockUser = {
    _id: 'user123',
    firstName: 'Test',
    lastName: 'Execution',
    email: 'execution@example.com',
    role: 'talent',
  };

  // Questions from Figma/Tag Map
  const mockQuestions = [
    {
      _id: 'q1',
      text: 'How do you usually make work-related decisions?',
      targetRole: 'talent',
      choices: [
        { text: 'I rely on experience and act fast', tags: ['Confident', 'Proactive'] },
        { text: 'I weigh all options before deciding', tags: ['Adaptive', 'Versatile'] },
      ],
    },
    {
      _id: 'q2',
      text: 'How do you handle unexpected changes in a project?',
      targetRole: 'talent',
      choices: [
        { text: 'I quickly adapt and find a solution', tags: ['Adaptive', 'Proactive'] },
        { text: 'I stay calm and wait for guidance', tags: ['Dependable'] },
      ],
    },
  ];

  function MockModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'mockId' });
  }
  (MockModel as any).find = jest.fn();
  (MockModel as any).findOne = jest.fn();
  (MockModel as any).findOneAndUpdate = jest.fn().mockReturnValue({
    exec: jest.fn().mockResolvedValue({ _id: 'mockId' }),
  });

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getModelToken(QuizQuestion.name))
      .useValue(MockModel)
      .overrideProvider(getModelToken(QuizResponse.name))
      .useValue(MockModel)
      .overrideProvider(getModelToken(User.name))
      .useValue(MockModel)
      .overrideProvider(getModelToken(TalentProfile.name))
      .useValue(MockModel)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    // Mock Login
    const bcrypt = require('bcrypt');
    const hash = await bcrypt.hash('password123', 10);
    (MockModel as any).findOne.mockReturnValue({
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

  it('Scenario: User selects Adaptive/Proactive choices', async () => {
    // 1. Mock finding questions
    (MockModel as any).find.mockImplementation((query) => {
      if (query.targetRole === 'talent') {
        return { exec: jest.fn().mockResolvedValue(mockQuestions) };
      }
      return { exec: jest.fn().mockResolvedValue([]) };
    });

    // 2. Mock saving responses
    const responses = [
      { user: mockUser._id, question: mockQuestions[0], selectedChoiceIndex: 1 }, // Tags: Adaptive, Versatile
      { user: mockUser._id, question: mockQuestions[1], selectedChoiceIndex: 0 }, // Tags: Adaptive, Proactive
    ];

    (MockModel as any).find.mockImplementation((query) => {
      if (query.user === mockUser._id) {
        return {
          populate: jest.fn().mockReturnValue({
            exec: jest.fn().mockResolvedValue(responses),
          }),
        };
      }
      return { exec: jest.fn().mockResolvedValue(mockQuestions) };
    });

    // 3. Complete Quiz
    const response = await request(app.getHttpServer())
      .post('/quiz/complete')
      .set('Authorization', `Bearer ${jwtToken}`)
      .expect(201);

    // 4. Verify results
    // Adaptive count: 2, Versatile count: 1, Proactive count: 1
    // Top tag should be Adaptive
    expect(response.body.tags).toContain('Adaptive');
    expect(response.body.tags).toContain('Versatile');
    expect(response.body.tags).toContain('Proactive');
    expect(response.body.tags[0]).toEqual('Adaptive'); // Most frequent
  });
});
