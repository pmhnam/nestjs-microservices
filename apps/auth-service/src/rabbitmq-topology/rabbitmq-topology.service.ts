import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp from 'amqp-connection-manager';
import {
  AUTH_EXCHANGE_FANOUT_NAME,
  EMAIL_AUTH_QUEUE,
  SMS_AUTH_QUEUE,
} from '../rabbitmq/token';

@Injectable()
export class RabbitMQTopologyService implements OnModuleInit {
  private logger = new Logger(RabbitMQTopologyService.name);
  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    await this.setup();
  }

  private async setup() {
    try {
      const rabbitMqUrl = this.configService.get<string>('RMQ_URLS');
      // Setup RabbitMQ connection and channels here

      const connection = await amqp.connect(rabbitMqUrl);
      const channel = await connection.createChannel();

      const exchangeName = AUTH_EXCHANGE_FANOUT_NAME;
      await channel.assertExchange('events.topic', 'topic', { durable: true });
      this.logger.log(`Exchange '${exchangeName}' created.`);

      // const emailQueue = EMAIL_AUTH_QUEUE;
      // const smsQueue = SMS_AUTH_QUEUE;
      // await channel.assertQueue(emailQueue, { durable: true });
      // await channel.assertQueue(smsQueue, { durable: true });
      // this.logger.log(`Queues '${emailQueue}' and '${smsQueue}' created.`);

      // await channel.bindQueue(emailQueue, exchangeName, '');
      // await channel.bindQueue(smsQueue, exchangeName, '');
      // this.logger.log(
      //   `Queues '${emailQueue}' and '${smsQueue}' bound to exchange '${exchangeName}'.`,
      // );

      await channel.close();
      await connection.close();
    } catch (error) {
      this.logger.error('Error setting up RabbitMQ topology', error);
    }
  }
}
