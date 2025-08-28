import { Body, Controller, Post } from '@nestjs/common';
import { AuthServiceService } from './auth-service.service';

@Controller('auth')
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @Post()
  forgotPassword(@Body() data: { email: string }) {
    return this.authServiceService.forgotPassword(data.email);
  }
}
