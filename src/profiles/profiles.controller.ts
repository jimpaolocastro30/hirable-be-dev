import { Controller, Post, Get, Put, Body, UseGuards, Request } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateEmployerProfileDto } from './dto/create-employer-profile.dto';
import { CreateTalentProfileDto } from './dto/create-talent-profile.dto';
import { UpdateEmployerProfileDto } from './dto/update-employer-profile.dto';
import { UpdateTalentProfileDto } from './dto/update-talent-profile.dto';

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  @UseGuards(JwtAuthGuard)
  @Post('employer')
  async createEmployerProfile(@Request() req, @Body() profileData: CreateEmployerProfileDto) {
    return this.profilesService.createEmployerProfile(req.user.userId, profileData);
  }

  @UseGuards(JwtAuthGuard)
  @Post('talent')
  async createTalentProfile(@Request() req, @Body() profileData: CreateTalentProfileDto) {
    return this.profilesService.createTalentProfile(req.user.userId, profileData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyProfile(@Request() req) {
    if (req.user.role === 'employer') {
      return this.profilesService.getEmployerProfile(req.user.userId);
    } else {
      return this.profilesService.getTalentProfile(req.user.userId);
    }
  }

  @UseGuards(JwtAuthGuard)
  @Put('me')
  async updateMyProfile(@Request() req, @Body() profileData: UpdateEmployerProfileDto | UpdateTalentProfileDto) {
    if (req.user.role === 'employer') {
      return this.profilesService.updateEmployerProfile(req.user.userId, profileData as UpdateEmployerProfileDto);
    } else {
      return this.profilesService.updateTalentProfile(req.user.userId, profileData as UpdateTalentProfileDto);
    }
  }
}
