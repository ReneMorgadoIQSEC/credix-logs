import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { LogsService } from './logs.service';

@Controller('logs')
@UseGuards(AuthGuard)
export class LogsController {
  constructor(private readonly logsService: LogsService) {}

  @Post(':identifier')
  create(@Param('identifier') identifier: string, @Body() data: any) {
    return this.logsService.create(identifier, data);
  }

  @Get()
  findAll(@Query('identifier') identifier?: string) {
    return this.logsService.findAll(identifier);
  }
}
