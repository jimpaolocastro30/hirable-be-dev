import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuizService } from './quiz.service';
import { QuizController } from './quiz.controller';
import { QuizQuestion, QuizQuestionSchema } from './schemas/quiz-question.schema';
import { QuizResponse, QuizResponseSchema } from './schemas/quiz-response.schema';
import { ProfilesModule } from '../profiles/profiles.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: QuizQuestion.name, schema: QuizQuestionSchema },
      { name: QuizResponse.name, schema: QuizResponseSchema },
    ]),
    ProfilesModule,
  ],
  providers: [QuizService],
  controllers: [QuizController],
})
export class QuizModule {}
