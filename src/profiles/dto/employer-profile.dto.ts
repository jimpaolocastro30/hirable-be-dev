import { IsString, IsNotEmpty, IsArray, IsOptional } from 'class-validator';

export class EmployerProfileDto {
  @IsString()
  @IsNotEmpty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  companySize: string;

  @IsString()
  @IsNotEmpty()
  industry: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  country: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  workstyleTags?: string[];
}
