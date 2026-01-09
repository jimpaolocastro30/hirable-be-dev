import { IsString, IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class EducationDto {
  @IsString()
  @IsOptional()
  degree?: string;
  @IsString()
  @IsOptional()
  school?: string;
  @IsString()
  @IsOptional()
  years?: string;
}

class CertificateDto {
  @IsString()
  @IsOptional()
  name?: string;
  @IsString()
  @IsOptional()
  issuer?: string;
  @IsString()
  @IsOptional()
  year?: string;
}

class LinkDto {
  @IsString()
  @IsOptional()
  label?: string;
  @IsString()
  @IsOptional()
  url?: string;
}

class EmploymentHistoryDto {
  @IsString()
  @IsOptional()
  role?: string;
  @IsString()
  @IsOptional()
  company?: string;
  @IsString()
  @IsOptional()
  period?: string;
  @IsString()
  @IsOptional()
  description?: string;
}

export class UpdateTalentProfileDto {
  @IsString()
  @IsOptional()
  profilePhoto?: string;

  @IsString()
  @IsOptional()
  about?: string;

  @IsString()
  @IsOptional()
  professionalTitle?: string;

  @IsString()
  @IsOptional()
  city?: string;

  @IsString()
  @IsOptional()
  country?: string;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  skills?: string[];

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
  @IsOptional()
  salaryExpectation?: string;
}
