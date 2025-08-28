import { Controller } from '@nestjs/common';
import { MailsServiceService } from './mails-service.service';
import { Ctx, EventPattern, Payload, RmqContext } from '@nestjs/microservices';

@Controller()
export class MailsServiceController {
  constructor(private readonly mailsServiceService: MailsServiceService) {}

  @EventPattern('auth.password.forgot')
  sendForgotPasswordEmail(
    @Payload() data: { email: string },
    @Ctx() context: RmqContext,
  ) {
    return this.mailsServiceService.sendForgotPasswordEmail(
      context,
      data.email,
    );
  }
}
