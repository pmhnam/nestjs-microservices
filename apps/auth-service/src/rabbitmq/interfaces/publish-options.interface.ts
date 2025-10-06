import { PublishOptions } from 'node_modules/amqp-connection-manager/dist/types/ChannelWrapper';

// Format following NestJS style guide for interfaces
export interface INestPublishOptions extends PublishOptions {
  contentType: string;
  messageId: string;
  persistent?: boolean;
  timestamp?: number;
  headers?: Record<string, unknown>;
}
