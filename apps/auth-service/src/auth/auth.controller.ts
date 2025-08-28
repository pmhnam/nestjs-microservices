import { Controller, Post, Version } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Payload } from '@nestjs/microservices';
import { ForgotPasswordDto } from './dto/forgot-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('forgot-password')
  @Version('1')
  async forgotPassword(@Payload() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto.email);
  }
}
