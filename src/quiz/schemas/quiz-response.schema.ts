import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
import { QuizQuestion } from './quiz-question.schema';

@Schema({ timestamps: true })
export class QuizResponse extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  user: User;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'QuizQuestion', required: true })
  question: QuizQuestion;

  @Prop({ required: true })
  selectedChoiceIndex: number;
}

export const QuizResponseSchema = SchemaFactory.createForClass(QuizResponse);
