import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { QuizService } from '../src/quiz/quiz.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const quizService = app.get(QuizService);

  const talentQuestions = [
    {
      text: 'How do you usually make work-related decisions?',
      targetRole: 'talent',
      choices: [
        { text: 'I rely on experience and act fast', tags: ['Confident', 'Proactive'] },
        { text: 'I weigh all options before deciding', tags: ['Adaptive', 'Versatile'] },
        { text: 'I ask for feedback before moving forward', tags: ['Responsive', 'Dependable'] },
        { text: 'I prefer clear instructions to guide me', tags: ['Dependable'] },
      ],
    },
    {
      text: 'How do you handle unexpected changes in a project?',
      targetRole: 'talent',
      choices: [
        { text: 'I quickly adapt and find a solution', tags: ['Adaptive', 'Proactive'] },
        { text: 'I stay calm and wait for guidance', tags: ['Dependable', 'Responsive'] },
        { text: 'I express my concerns but follow the lead', tags: ['Responsive'] },
      ],
    },
  ];

  const employerQuestions = [
    {
      text: 'When your team needs a decision, I usually —',
      targetRole: 'employer',
      choices: [
        { text: 'Decide right away and move forward', tags: ['Decisive', 'Immediate', 'Assertive'] },
        { text: 'Think through the options before acting', tags: ['Flexible', 'Engaged'] },
        { text: 'Wait until everything is clear', tags: ['Fast-Paced'] },
      ],
    },
    {
      text: 'What is your preferred communication style with your team?',
      targetRole: 'employer',
      choices: [
        { text: 'Direct and to the point', tags: ['Assertive', 'Decisive'] },
        { text: 'Collaborative and inclusive', tags: ['Engaged', 'Flexible'] },
        { text: 'Frequent check-ins and updates', tags: ['Immediate', 'Fast-Paced'] },
      ],
    },
  ];

  console.log('Seeding talent questions...');
  for (const q of talentQuestions) {
    await quizService.createQuestion(q);
  }

  console.log('Seeding employer questions...');
  for (const q of employerQuestions) {
    await quizService.createQuestion(q);
  }

  console.log('Seeding completed successfully!');
  await app.close();
}

bootstrap();
