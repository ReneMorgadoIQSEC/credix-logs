import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { LogsModule } from './logs/logs.module';
import { Log } from './logs/log.model';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'sqlite',
        storage: configService.get<string>(
          'DATABASE_PATH',
          './data/logs.sqlite',
        ),
        models: [Log],
        autoLoadModels: true,
        synchronize: true,
      }),
    }),
    LogsModule,
  ],
})
export class AppModule {}
