import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp from 'amqp-connection-manager';

@Injectable()
export class RabbitMQTopologyService implements OnApplicationBootstrap {
  private logger = new Logger(RabbitMQTopologyService.name);
  constructor(private readonly configService: ConfigService) {}

  async onApplicationBootstrap() {
    await this.setup();
  }

  private async setup() {
    try {
      const rabbitMqUrl = this.configService.get<string>('RMQ_URLS');
      console.log('🔧 Setting up RabbitMQ topology with URL:', rabbitMqUrl);
      // Setup RabbitMQ connection and channels here

      const connection = await amqp.connect(rabbitMqUrl);
      const channel = await connection.createChannel();

      await channel.assertExchange('events.topic', 'topic', { durable: true });

      const emailQueue =
        this.configService.get<string>('RMQ_QUEUE') ?? 'email.auth.q';
      await channel.assertQueue(emailQueue, { durable: true });

      await channel.bindQueue(
        emailQueue,
        'events.topic',
        'auth.password.forgot',
      );

      await channel.close();
      await connection.close();
      console.log('🎯 RabbitMQ topology setup completed successfully!');
    } catch (error) {
      this.logger.error('❌ Error setting up RabbitMQ topology', error);
    }
  }
}
