import { Controller, Get } from '@nestjs/common';
import { MailsServiceService } from './mails-service.service';

@Controller()
export class MailsServiceController {
  constructor(private readonly mailsServiceService: MailsServiceService) {}

  @Get()
  getHello(): string {
    return this.mailsServiceService.getHello();
  }
}
