import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule as NestJwtModule } from '@nestjs/jwt';
import { JwtService } from './jwt.service';

@Module({
  imports: [ConfigModule, NestJwtModule],
  providers: [JwtService],
  exports: [JwtService],
})
export class JwtModule {}
