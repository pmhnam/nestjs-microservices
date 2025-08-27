import { Inject, Injectable } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { RQM_CLIENT } from './token';

@Injectable()
export class RabbitMQService {
  constructor(@Inject(RQM_CLIENT) private readonly client: ClientProxy) {}

  public publish(pattern: string, data: any) {
    this.client.emit(pattern, data);
  }
}
