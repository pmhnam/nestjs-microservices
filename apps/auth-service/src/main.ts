import { NestFactory } from '@nestjs/core';
import { AuthServiceModule } from './app.module';
import {
  MicroserviceOptions,
  RmqStatus,
  Transport,
} from '@nestjs/microservices';
import rmqConfig from './configs/rmq.config';
import { ConfigType } from '@nestjs/config';
import { ValidationPipe, VersioningType } from '@nestjs/common';

async function bootstrap() {
  console.log('🚀 Starting Auth Service...');

  const app = await NestFactory.create(AuthServiceModule, { bufferLogs: true });

  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    prefix: 'v',
    defaultVersion: '1',
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      forbidUnknownValues: true,
    }),
  );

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
