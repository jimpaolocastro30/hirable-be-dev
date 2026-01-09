import { IsMongoId, IsNumber } from 'class-validator';

export class QuizResponseDto {
  @IsMongoId()
  question: string;

  @IsNumber()
  selectedChoiceIndex: number;
}
