import { HttpException, Injectable, Logger } from '@nestjs/common';
import { RabbitMQService } from '../rabbitmq/rabbitmq.service';
import { AccountRepository } from './repo/account.repo';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  constructor(
    private readonly rabbitmq: RabbitMQService,
    private readonly authRepo: AccountRepository,
  ) {}

  async forgotPassword(email: string) {
    try {
      const account = await this.authRepo.findByEmail(email);
      if (!account) {
        throw new HttpException('Account not found', 404);
      }
      await this.rabbitmq.publish('auth.password.forgot', { email });
      return true;
    } catch (error: unknown) {
      if (error instanceof HttpException) {
        this.logger.error(error.message);
        throw error;
      }
      this.logger.error('Unexpected error:', error);
      throw new HttpException('Internal server error', 500);
    }
  }
}
