import { NestFactory } from '@nestjs/core';
import { config } from 'dotenv';
import { mkdirSync } from 'fs';
import { dirname } from 'path';
import { AppModule } from './app.module';

config();

async function bootstrap() {
  const dbPath = process.env.DATABASE_PATH ?? './data/logs.sqlite';
  mkdirSync(dirname(dbPath), { recursive: true });

  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
