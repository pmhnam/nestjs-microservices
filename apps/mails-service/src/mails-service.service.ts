import { Injectable } from '@nestjs/common';

@Injectable()
export class MailsServiceService {
  getHello(): string {
    return 'Hello World!';
  }
}
