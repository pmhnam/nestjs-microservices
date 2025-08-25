import { Module } from '@nestjs/common';
import { MailsServiceController } from './mails-service.controller';
import { MailsServiceService } from './mails-service.service';

@Module({
  imports: [],
  controllers: [MailsServiceController],
  providers: [MailsServiceService],
})
export class MailsServiceModule {}
