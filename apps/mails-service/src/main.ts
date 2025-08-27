import { NestFactory } from '@nestjs/core';
import {
  MicroserviceOptions,
  RmqStatus,
  Transport,
} from '@nestjs/microservices';
import rmqConfig from './configs/rmq.config';
import { ConfigType } from '@nestjs/config';
import { MailsServiceModule } from './mails-service.module';

async function bootstrap() {
  console.log('🚀 Starting Mails Service...');

  const app = await NestFactory.create(MailsServiceModule, {
    bufferLogs: true,
  });

  const rmqOptions = app.get<ConfigType<typeof rmqConfig>>(rmqConfig.KEY);
  console.log('📡 RabbitMQ Config:', rmqOptions);

  const server = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: rmqOptions,
  });

  console.log('🔌 Starting microservices...');
  await app.startAllMicroservices();

  server.status.subscribe((status: RmqStatus) => {
    console.log('================status rabbit', status);
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`✅ Mails Service is running on: http://localhost:${port}`);
}

void bootstrap();
