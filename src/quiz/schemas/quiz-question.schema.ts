import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema()
class Choice {
  @Prop({ required: true })
  text: string;

  @Prop([String])
  tags: string[];
}

@Schema({ timestamps: true })
export class QuizQuestion extends Document {
  @Prop({ required: true })
  text: string;

  @Prop({ required: true, enum: ['employer', 'talent'] })
  targetRole: string;

  @Prop([Choice])
  choices: Choice[];
}

export const QuizQuestionSchema = SchemaFactory.createForClass(QuizQuestion);
