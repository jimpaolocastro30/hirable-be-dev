import { IsString, IsArray, IsOptional, ValidateNested, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';

class EducationDto {
  @IsString()
  degree: string;
  @IsString()
  school: string;
  @IsString()
  years: string;
}

class CertificateDto {
  @IsString()
  name: string;
  @IsString()
  issuer: string;
  @IsString()
  year: string;
}

class LinkDto {
  @IsString()
  label: string;
  @IsString()
  url: string;
}

class EmploymentHistoryDto {
  @IsString()
  role: string;
  @IsString()
  company: string;
  @IsString()
  period: string;
  @IsString()
  description: string;
}

export class TalentProfileDto {
  @IsString()
  @IsOptional()
  profilePhoto?: string;

  @IsString()
  @IsNotEmpty()
  about: string;

  @IsString()
  @IsNotEmpty()
  professionalTitle: string;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsString()
  @IsNotEmpty()
  country: string;

  @IsArray()
  @IsString({ each: true })
  skills: string[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EducationDto)
  @IsOptional()
  education?: EducationDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CertificateDto)
  @IsOptional()
  certificates?: CertificateDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => LinkDto)
  @IsOptional()
  links?: LinkDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => EmploymentHistoryDto)
  @IsOptional()
  employmentHistory?: EmploymentHistoryDto[];

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  workstyleTags?: string[];

  @IsString()
  @IsNotEmpty()
  salaryExpectation: string;
}
