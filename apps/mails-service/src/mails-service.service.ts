import { Injectable } from '@nestjs/common';
import { RabbitMQService } from './rabbitmq/rabbitmq.service';
import { RmqContext } from '@nestjs/microservices';
import { Channel, Message } from 'amqplib';

@Injectable()
export class MailsServiceService {
  constructor(private readonly rmq: RabbitMQService) {}

  sendForgotPasswordEmail(context: RmqContext, email: string) {
    const ch = context.getChannelRef() as Channel;
    const msg = context.getMessage() as Message;
    ch.ack(msg);
    console.log('send email to', email);
    console.log('msg', msg);
  }
}
