import { NestFactory } from '@nestjs/core';
import { MailsServiceModule } from './mails-service.module';

async function bootstrap() {
  const app = await NestFactory.create(MailsServiceModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
