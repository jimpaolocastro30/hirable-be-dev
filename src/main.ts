import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import * as fs from 'fs';
import * as path from 'path';

async function bootstrap() {
  const envPath = path.resolve(process.cwd(), '.env');
  const logger = new Logger('Bootstrap');

  if (!fs.existsSync(envPath)) {
    logger.error('.env file is missing! The application requires a .env file to start.');
    process.exit(1);
  }

  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  await app.listen(process.env.PORT ?? 3333);
  console.log(`Application is running on: http://localhost:3333/api`);
}
bootstrap();
