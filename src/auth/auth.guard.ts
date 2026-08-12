import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const header = request.headers.authorization;
    const expected = this.configService.get<string>('AUTH_TOKEN');

    if (!expected || !header) {
      throw new UnauthorizedException('Authorization header required');
    }

    const token = header.startsWith('Bearer ')
      ? header.slice('Bearer '.length).trim()
      : header.trim();

    if (token !== expected) {
      throw new UnauthorizedException('Invalid authorization token');
    }

    return true;
  }
}
