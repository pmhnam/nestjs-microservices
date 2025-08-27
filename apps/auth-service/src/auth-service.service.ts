import { Injectable } from '@nestjs/common';
import { RabbitMQService } from './rabbitmq/rabbitmq.service';

@Injectable()
export class AuthServiceService {
  constructor(private readonly rabbitmq: RabbitMQService) {}

  async forgotPassword(email: string) {
    await this.rabbitmq.publish('auth.password.forgot', { email });
    console.log(`📤 Emitted auth.events for ${email}`);
    return true;
  }
}
