import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { User } from '../../users/schemas/user.schema';

@Schema()
class Education {
  @Prop()
  degree: string;
  @Prop()
  school: string;
  @Prop()
  years: string;
}

@Schema()
class Certificate {
  @Prop()
  name: string;
  @Prop()
  issuer: string;
  @Prop()
  year: string;
}

@Schema()
class Link {
  @Prop()
  label: string;
  @Prop()
  url: string;
}

@Schema()
class EmploymentHistory {
  @Prop()
  role: string;
  @Prop()
  company: string;
  @Prop()
  period: string;
  @Prop()
  description: string;
}

@Schema({ timestamps: true })
export class TalentProfile extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'User', required: true })
  user: User;

  @Prop()
  profilePhoto: string;

  @Prop()
  about: string;

  @Prop()
  professionalTitle: string;

  @Prop()
  city: string;

  @Prop()
  country: string;

  @Prop([String])
  skills: string[];

  @Prop([Education])
  education: Education[];

  @Prop([Certificate])
  certificates: Certificate[];

  @Prop([Link])
  links: Link[];

  @Prop([EmploymentHistory])
  employmentHistory: EmploymentHistory[];

  @Prop([String])
  workstyleTags: string[];

  @Prop()
  salaryExpectation: string;
}

export const TalentProfileSchema = SchemaFactory.createForClass(TalentProfile);
