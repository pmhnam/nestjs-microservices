import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import rmqConfig from './rmq.config';

@Global()
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: './apps/mails-service/.env',
      load: [rmqConfig],
    }),
  ],
})
export class ConfigsModule {}
