import { NestFactory } from '@nestjs/core';
import { config } from 'dotenv';
import { mkdirSync } from 'fs';
import { dirname } from 'path';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
const logger = new Logger('Main');
config();

async function bootstrap() {
  const dbPath = process.env.DATABASE_PATH ?? './data/logs.sqlite';
  const port = process.env.PORT ?? 3000;
  mkdirSync(dirname(dbPath), { recursive: true });

  const app = await NestFactory.create(AppModule);
  logger.log(`Server is running on port ${port}`);
  logger.log(`Database path: ${dbPath}`);
  await app.listen(port);
}
bootstrap();
