import { Test, TestingModule } from '@nestjs/testing';
import { ProfilesService } from './profiles.service';
import { getModelToken } from '@nestjs/mongoose';
import { EmployerProfile } from './schemas/employer-profile.schema';
import { TalentProfile } from './schemas/talent-profile.schema';

describe('ProfilesService', () => {
  let service: ProfilesService;

  function MockModel(dto: any) {
    this.data = dto;
    this.save = jest.fn().mockResolvedValue({ ...dto, _id: 'mockId' });
  }
  MockModel.findOne = jest.fn();
  MockModel.findOneAndUpdate = jest.fn();

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProfilesService,
        {
          provide: getModelToken(EmployerProfile.name),
          useValue: MockModel,
        },
        {
          provide: getModelToken(TalentProfile.name),
          useValue: MockModel,
        },
      ],
    }).compile();

    service = module.get<ProfilesService>(ProfilesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an employer profile', async () => {
    const profileData = { companyName: 'Test Corp' };
    const result = await service.createEmployerProfile('user123', profileData);
    expect(result.companyName).toEqual('Test Corp');
    expect(result._id).toBeDefined();
  });

  it('should create a talent profile', async () => {
    const profileData = { professionalTitle: 'Developer' };
    const result = await service.createTalentProfile('user123', profileData);
    expect(result.professionalTitle).toEqual('Developer');
    expect(result._id).toBeDefined();
  });
});
