import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { QuizService } from './quiz.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CreateQuestionDto } from './dto/create-question.dto';
import { QuizResponseDto } from './dto/quiz-response.dto';
import { ProfilesService } from '../profiles/profiles.service';

@Controller('quiz')
export class QuizController {
  constructor(
    private quizService: QuizService,
    private profilesService: ProfilesService,
  ) {}

  @UseGuards(JwtAuthGuard)
  @Get('questions')
  async getQuestions(@Request() req) {
    return this.quizService.getQuestionsByRole(req.user.role);
  }

  @UseGuards(JwtAuthGuard)
  @Post('response')
  async saveResponse(@Request() req, @Body() responseData: QuizResponseDto) {
    return this.quizService.saveResponse(req.user.userId, responseData);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my-responses')
  async getMyResponses(@Request() req) {
    return this.quizService.getUserResponses(req.user.userId);
  }

  @Post('admin/question')
  async createQuestion(@Body() questionData: CreateQuestionDto) {
    return this.quizService.createQuestion(questionData);
  }

  @UseGuards(JwtAuthGuard)
  @Post('complete')
  async completeQuiz(@Request() req) {
    const tags = await this.quizService.calculateUserTags(req.user.userId);
    if (req.user.role === 'employer') {
      await this.profilesService.updateEmployerProfile(req.user.userId, { workstyleTags: tags });
    } else {
      await this.profilesService.updateTalentProfile(req.user.userId, { workstyleTags: tags });
    }
    return { tags };
  }
}
