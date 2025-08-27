import { Controller } from '@nestjs/common';
import { MailsServiceService } from './mails-service.service';
import { EventPattern, Payload } from '@nestjs/microservices';

@Controller()
export class MailsServiceController {
  constructor(private readonly mailsServiceService: MailsServiceService) {}

  @EventPattern('auth.password.changed')
  sendForgotPasswordEmail(@Payload() data: { email: string }) {
    console.log('📨 Received forgot password email request for:', data?.email);
    console.log('📦 Full payload:', data);
    // return this.mailsServiceService.sendForgotPasswordEmail(
    //   context,
    //   data.email,
    // );
  }
}
