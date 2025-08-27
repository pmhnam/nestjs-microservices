import { Body, Controller, Post } from '@nestjs/common';
import { AuthServiceService } from './auth-service.service';
import { EventPattern, Payload } from '@nestjs/microservices';
import { EMAIL_AUTH_QUEUE } from './rabbitmq/token';

@Controller('auth')
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @Post()
  forgotPassword(@Body() data: { email: string }) {
    return this.authServiceService.forgotPassword(data.email);
  }

  @EventPattern(EMAIL_AUTH_QUEUE)
  forgotPassword2(@Payload() data: { email: string }) {
    console.log('running....', data);
  }
}
