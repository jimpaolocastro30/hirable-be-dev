import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';
import { getModelToken } from '@nestjs/mongoose';
import { EmployerProfile } from '../src/profiles/schemas/employer-profile.schema';
import { TalentProfile } from '../src/profiles/schemas/talent-profile.schema';
import { User } from '../src/users/schemas/user.schema';

describe('Profiles (e2e)', () => {
  let app: INestApplication;
  let jwtToken: string;

  const mockUser = {
    _id: 'user123',
    email: 'profile-e2e@example.com',
    role: 'employer',
  };

  const mockEmployerProfile = {
    companyName: 'Test Corp',
    companySize: '11-50',
    industry: 'Tech',
    city: 'NY',
    country: 'USA',
    workstyleTags: ['remote'],
  };

  // Constructor-based mock for Mongoose
  function MockProfileModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'profileId' });
  }
  (MockProfileModel as any).findOne = jest.fn();
  (MockProfileModel as any).findOneAndUpdate = jest.fn();

  function MockUserModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'user123' });
  }
  (MockUserModel as any).findOne = jest.fn();

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(getModelToken(EmployerProfile.name))
      .useValue(MockProfileModel)
      .overrideProvider(getModelToken(TalentProfile.name))
      .useValue(MockProfileModel)
      .overrideProvider(getModelToken(User.name))
      .useValue(MockUserModel)
      .compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new ValidationPipe());
    await app.init();

    // Login to get a token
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

  it('/profiles/employer (POST)', () => {
    return request(app.getHttpServer())
      .post('/profiles/employer')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send(mockEmployerProfile)
      .expect(201)
      .then((response) => {
        expect(response.body.companyName).toEqual(mockEmployerProfile.companyName);
      });
  });

  it('/profiles/me (GET)', () => {
    (MockProfileModel as any).findOne.mockReturnValue({
      exec: jest.fn().mockResolvedValue({ ...mockEmployerProfile, user: 'user123' }),
    });

    return request(app.getHttpServer())
      .get('/profiles/me')
      .set('Authorization', `Bearer ${jwtToken}`)
      .expect(200)
      .then((response) => {
        expect(response.body.companyName).toEqual(mockEmployerProfile.companyName);
      });
  });

  it('/profiles/me (PUT)', () => {
    const updatedData = { ...mockEmployerProfile, companyName: 'Updated Corp' };
    (MockProfileModel as any).findOneAndUpdate.mockReturnValue({
      exec: jest.fn().mockResolvedValue(updatedData),
    });

    return request(app.getHttpServer())
      .put('/profiles/me')
      .set('Authorization', `Bearer ${jwtToken}`)
      .send(updatedData)
      .expect(200)
      .then((response) => {
        expect(response.body.companyName).toEqual('Updated Corp');
      });
  });
});
