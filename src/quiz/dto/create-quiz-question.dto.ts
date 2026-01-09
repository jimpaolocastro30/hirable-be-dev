import { IsString, IsArray, IsEnum, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class ChoiceDto {
  @IsString()
  text: string;

  @IsArray()
  @IsString({ each: true })
  tags: string[];
}

export class CreateQuizQuestionDto {
  @IsString()
  text: string;

  @IsEnum(['employer', 'talent'])
  targetRole: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => ChoiceDto)
  choices: ChoiceDto[];
}
