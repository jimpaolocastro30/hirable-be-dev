import { expect } from 'chai';
import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { UsersService } from './users.service';
import { User } from './schemas/user.schema';

describe('UsersService (Mocha)', () => {
  let service: UsersService;
  let model: any;

  const mockUser = {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    password: 'hashedpassword',
    role: 'employer',
  };

  function MockModel(dto: any) {
    this.data = dto;
    this.save = () => Promise.resolve(dto);
  }
  MockModel.findOne = () => ({ exec: () => Promise.resolve(mockUser) });
  MockModel.findById = () => ({ exec: () => Promise.resolve(mockUser) });

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        {
          provide: getModelToken(User.name),
          useValue: MockModel,
        },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
  });

  it('should be defined', () => {
    expect(service).to.not.be.undefined;
  });

  it('should create a user', async () => {
    const result = await service.create(mockUser);
    expect(result.email).to.equal(mockUser.email);
  });
});
