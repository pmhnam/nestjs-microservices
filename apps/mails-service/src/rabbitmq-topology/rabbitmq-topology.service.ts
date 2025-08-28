import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import amqp, { Channel } from 'amqp-connection-manager';
import {
  AUTH_EXCHANGE_TOPIC_NAME,
  AUTH_PASSWORD_FORGOT_ROUTING_KEY,
} from '../rabbitmq/token';

@Injectable()
export class RabbitMQTopologyService implements OnModuleInit {
  private logger = new Logger(RabbitMQTopologyService.name);
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    this.setup();
  }

  private setup() {
    try {
      const rmqUrl =
        this.configService.get<string>('RMQ_URLS') ??
        'amqp://guest:guest@localhost:5672/dev';
      const urls = rmqUrl.split(',').map((url) => url.trim());
      const connection = amqp.connect(urls);

      connection.createChannel({
        name: 'mailer-service-topology-setup-channel',
        setup: async (ch: Channel) => {
          this.logger.log('🔌 Setting up RabbitMQ channel...');

          // Assert exchange
          await ch.assertExchange(AUTH_EXCHANGE_TOPIC_NAME, 'topic', {
            durable: true,
          });
          this.logger.log(
            `📡 Exchange '${AUTH_EXCHANGE_TOPIC_NAME}' asserted successfully`,
          );

          const emailQueue =
            this.configService.get<string>('RMQ_QUEUE') || 'email.q';
          this.logger.log(`📥 Setting up queue: ${emailQueue}`);

          // Assert queue
          await ch.assertQueue(emailQueue, { durable: true });
          this.logger.log(`📥 Queue '${emailQueue}' asserted successfully`);

          // Bind queue to exchange
          await ch.bindQueue(
            emailQueue,
            AUTH_EXCHANGE_TOPIC_NAME,
            AUTH_PASSWORD_FORGOT_ROUTING_KEY,
          );
          this.logger.log(
            `🔗 Queue '${emailQueue}' bound to exchange '${AUTH_EXCHANGE_TOPIC_NAME}' with routing key '${AUTH_PASSWORD_FORGOT_ROUTING_KEY}'`,
          );

          this.logger.log('🎯 RabbitMQ topology setup completed successfully!');
          return ch;
        },
      });

      // Listen for connection events
      connection.on('connect', () => {
        this.logger.log('✅ RabbitMQ connection established');
      });

      connection.on('disconnect', (err: Error) => {
        this.logger.warn('⚠️ RabbitMQ connection lost', err?.message);
      });

      connection.on('connectFailed', (err: Error) => {
        this.logger.error('❌ RabbitMQ connection failed', err?.message);
      });

      // Auto-close connection sau khi setup (optional)
      setTimeout(() => {
        connection.close().catch((closeError: Error) => {
          this.logger.warn(
            '⚠️ Error closing RabbitMQ connection',
            closeError?.message,
          );
        });
        this.logger.log('🔌 RabbitMQ topology connection closed');
      }, 5000);
    } catch (error: unknown) {
      this.logger.error(
        '❌ Error setting up RabbitMQ topology',
        (error as Error)?.stack || (error as Error)?.message || error,
      );
      throw error;
    }
  }
}
