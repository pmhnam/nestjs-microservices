import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './auth-service.module';
import {
  MicroserviceOptions,
  RmqStatus,
  Transport,
} from '@nestjs/microservices';
import rmqConfig from './configs/rmq.config';
import { ConfigType } from '@nestjs/config';

async function bootstrap() {
  console.log('🚀 Starting Auth Service...');

  const app = await NestFactory.create(AuthServiceModule, { bufferLogs: true });

  const rmqOptions = app.get<ConfigType<typeof rmqConfig>>(rmqConfig.KEY);
  console.log('📡 RabbitMQ Config:', rmqOptions);

  const server = app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: rmqOptions,
  });

  console.log('🔌 Starting microservices...');
  await app.startAllMicroservices();

  server.status.subscribe((status: RmqStatus) => {
    console.log(status);
  });

  const port = process.env.PORT ?? 3001;
  await app.listen(port);
  console.log(`✅ Auth Service is running on: http://localhost:${port}`);
}

void bootstrap();
