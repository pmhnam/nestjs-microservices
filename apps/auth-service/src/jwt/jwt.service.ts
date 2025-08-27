import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService as NestJwtService } from '@nestjs/jwt';

@Injectable()
export class JwtService {
  constructor(
    private readonly jwt: NestJwtService,
    private readonly config: ConfigService,
  ) {}

  generateAccessToken(payload: Record<string, any>): string {
    return this.jwt.sign(payload, {
      secret: this.config.get('JWT_ACCESS_SECRET'),
      expiresIn: '1h',
    });
  }
  generateRefreshToken(payload: Record<string, any>): string {
    return this.jwt.sign(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET'),
      expiresIn: '7d',
    });
  }

  verifyAccessToken(token: string): Record<string, any> {
    return this.jwt.verify(token, {
      secret: this.config.get('JWT_ACCESS_SECRET'),
    });
  }

  verifyRefreshToken(token: string): Record<string, any> {
    return this.jwt.verify(token, {
      secret: this.config.get('JWT_REFRESH_SECRET'),
    });
  }
}
