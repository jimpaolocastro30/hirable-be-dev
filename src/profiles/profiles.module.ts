import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProfilesService } from './profiles.service';
import { ProfilesController } from './profiles.controller';
import { EmployerProfile, EmployerProfileSchema } from './schemas/employer-profile.schema';
import { TalentProfile, TalentProfileSchema } from './schemas/talent-profile.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: EmployerProfile.name, schema: EmployerProfileSchema },
      { name: TalentProfile.name, schema: TalentProfileSchema },
    ]),
  ],
  providers: [ProfilesService],
  controllers: [ProfilesController],
  exports: [ProfilesService],
})
export class ProfilesModule {}
