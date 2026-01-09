import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

@Schema({ timestamps: true })
export class EmployerProfile extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  user: User;

  @Prop({ required: true })
  companyName: string;

  @Prop({ required: true })
  companySize: string;

  @Prop({ required: true })
  industry: string;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  country: string;

  @Prop([String])
  workstyleTags: string[];
}

export const EmployerProfileSchema = SchemaFactory.createForClass(EmployerProfile);
