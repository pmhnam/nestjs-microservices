import { registerAs } from '@nestjs/config';

export type RmqConfig = {
  urls: string[];
  queue: string;
  prefetchCount: number;
  noAck: boolean;
  queueOptions: { durable: boolean };
};

export default registerAs(
  'rmq',
  (): RmqConfig => ({
    urls: (process.env.RMQ_URLS ?? '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean) || ['amqp://guest:guest@localhost:5672/dev'],
    queue: process.env.RMQ_QUEUE || 'email.auth.queue',
    prefetchCount: parseInt(process.env.RMQ_PREFETCH || '10', 10),
    noAck: (process.env.RMQ_NO_ACK ?? 'false').toLowerCase() === 'true',
    queueOptions: {
      durable: (process.env.RMQ_DURABLE ?? 'true').toLowerCase() === 'true',
    },
  }),
);
