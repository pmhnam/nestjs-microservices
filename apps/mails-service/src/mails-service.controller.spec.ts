import { Test, TestingModule } from '@nestjs/testing';
import { MailsServiceController } from './mails-service.controller';
import { MailsServiceService } from './mails-service.service';

describe('MailsServiceController', () => {
  let mailsServiceController: MailsServiceController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [MailsServiceController],
      providers: [MailsServiceService],
    }).compile();

    mailsServiceController = app.get<MailsServiceController>(MailsServiceController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(mailsServiceController.getHello()).toBe('Hello World!');
    });
  });
});
