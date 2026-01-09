import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { QuizQuestion } from './schemas/quiz-question.schema';
import { QuizResponse } from './schemas/quiz-response.schema';

@Injectable()
export class QuizService {
  constructor(
    @InjectModel(QuizQuestion.name) private questionModel: Model<QuizQuestion>,
    @InjectModel(QuizResponse.name) private responseModel: Model<QuizResponse>,
  ) {}

  async getQuestionsByRole(role: string) {
    return this.questionModel.find({ targetRole: role }).exec();
  }

  async saveResponse(userId: string, responseData: any) {
    const response = new this.responseModel({ ...responseData, user: userId });
    return response.save();
  }

  async getUserResponses(userId: string) {
    return this.responseModel.find({ user: userId }).populate('question').exec();
  }

  async createQuestion(questionData: any) {
    const question = new this.questionModel(questionData);
    return question.save();
  }

  async calculateUserTags(userId: string): Promise<string[]> {
    const responses = await this.responseModel.find({ user: userId }).populate('question').exec();
    const tagCounts: { [key: string]: number } = {};

    responses.forEach((res) => {
      const question = res.question as unknown as QuizQuestion;
      if (question && question.choices[res.selectedChoiceIndex]) {
        const choice = question.choices[res.selectedChoiceIndex];
        choice.tags.forEach((tag) => {
          tagCounts[tag] = (tagCounts[tag] || 0) + 1;
        });
      }
    });

    // Sort tags by count descending and take top 5
    return Object.entries(tagCounts)
      .sort(([, a], [, b]) => b - a)
      .map(([tag]) => tag)
      .slice(0, 5);
  }
}
