import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { EmployerProfile } from './schemas/employer-profile.schema';
import { TalentProfile } from './schemas/talent-profile.schema';

@Injectable()
export class ProfilesService {
  constructor(
    @InjectModel(EmployerProfile.name) private employerModel: Model<EmployerProfile>,
    @InjectModel(TalentProfile.name) private talentModel: Model<TalentProfile>,
  ) {}

  async createEmployerProfile(userId: string, profileData: any) {
    const profile = new this.employerModel({ ...profileData, user: userId });
    return profile.save();
  }

  async createTalentProfile(userId: string, profileData: any) {
    const profile = new this.talentModel({ ...profileData, user: userId });
    return profile.save();
  }

  async getEmployerProfile(userId: string) {
    const profile = await this.employerModel.findOne({ user: userId }).exec();
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async getTalentProfile(userId: string) {
    const profile = await this.talentModel.findOne({ user: userId }).exec();
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async updateEmployerProfile(userId: string, profileData: any) {
    return this.employerModel.findOneAndUpdate({ user: userId }, profileData, { new: true }).exec();
  }

  async updateTalentProfile(userId: string, profileData: any) {
    return this.talentModel.findOneAndUpdate({ user: userId }, profileData, { new: true }).exec();
  }
}
