import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { Log } from './log.model';
import { LogsController } from './logs.controller';
import { LogsService } from './logs.service';

@Module({
  imports: [SequelizeModule.forFeature([Log])],
  controllers: [LogsController],
  providers: [LogsService],
})
export class LogsModule {}
