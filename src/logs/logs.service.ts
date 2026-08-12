import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Log } from './log.model';

@Injectable()
export class LogsService {
  constructor(
    @InjectModel(Log)
    private readonly logModel: typeof Log,
  ) {}

  async create(identifier: string, data: any): Promise<Log> {
    return this.logModel.create({ identifier, data });
  }

  async findAll(identifier?: string): Promise<Log[]> {
    const where = identifier ? { identifier } : undefined;
    return this.logModel.findAll({
      where,
      order: [['createdAt', 'DESC']],
    });
  }
}
