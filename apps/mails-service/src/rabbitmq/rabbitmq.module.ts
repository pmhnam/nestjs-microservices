import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { RQM_CLIENT } from './token';
import { RabbitMQService } from './rabbitmq.service';
import rmqConfig from '../configs/rmq.config';
import { ConfigType } from '@nestjs/config';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: RQM_CLIENT,
        inject: [rmqConfig.KEY],
        useFactory: (rmqOptions: ConfigType<typeof rmqConfig>) => ({
          transport: Transport.RMQ,
          options: rmqOptions,
        }),
      },
    ]),
  ],
  providers: [RabbitMQService],
  exports: [RabbitMQService],
})
export class RabbitMQModule {}
