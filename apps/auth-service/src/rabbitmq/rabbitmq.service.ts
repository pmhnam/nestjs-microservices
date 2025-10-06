import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import {
  AmqpConnectionManager,
  ChannelWrapper,
  connect,
} from 'amqp-connection-manager';
import { ConfigService } from '@nestjs/config';
import { ConfirmChannel } from 'amqplib';
import { randomUUID } from 'crypto';
import { INestPublishOptions } from './interfaces/publish-options.interface';

@Injectable()
export class RabbitMQService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RabbitMQService.name);
  private conn!: AmqpConnectionManager;
  private ch!: ChannelWrapper;

  constructor(private readonly config: ConfigService) {}

  onModuleInit() {
    const urls = this.config.get<string[]>('RMQ_URLS') ?? [
      'amqp://guest:guest@localhost:5672/dev',
    ];
    const exchange =
      this.config.get<string>('RMQ_EVENTS_EXCHANGE') || 'events.topic';
    const type =
      this.config.get<'topic' | 'direct' | 'fanout'>('RMQ_EXCHANGE_TYPE') ||
      'topic';

    this.conn = connect(urls, {
      connectionOptions: {
        clientProperties: { connection_name: 'auth-service' },
      },
    });

    this.conn.on('connect', () => this.logger.log('RabbitMQ connected'));
    this.conn.on('disconnect', (params) =>
      this.logger.warn('RabbitMQ disconnected', params),
    );
    this.ch = this.conn.createChannel({
      json: false,
      setup: async (channel: ConfirmChannel) => {
        await channel.assertExchange(exchange, type, { durable: true });
      },
    });
  }

  async onModuleDestroy() {
    try {
      await this.ch?.close();
    } catch {
      /* empty */
    }
    try {
      await this.conn?.close();
    } catch {
      /* empty */
    }
  }

  public async publish(
    routingKey: string,
    payload: unknown,
    opts?: {
      messageId?: string;
      persistent?: boolean;
    },
  ): Promise<void> {
    const exchange =
      this.config.get<string>('RMQ_EVENTS_EXCHANGE') ?? 'events.topic';
    const msg = { pattern: routingKey, data: payload };
    const body = Buffer.from(JSON.stringify(msg));
    const messageId = opts?.messageId ?? randomUUID();
    const options: INestPublishOptions = {
      contentType: 'application/json',
      messageId,
      persistent: opts?.persistent ?? true,
      timestamp: Date.now(),
      headers: {
        v: 1,
      },
    };
    await this.ch.publish(exchange, routingKey, body, options);
  }
}
