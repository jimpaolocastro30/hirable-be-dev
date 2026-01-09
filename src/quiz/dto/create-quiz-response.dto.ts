import { IsString, IsNumber, IsMongoId } from 'class-validator';

export class CreateQuizResponseDto {
  @IsMongoId()
  question: string;

  @IsNumber()
  selectedChoiceIndex: number;
}
