import { Module } from '@nestjs/common';
import { MailsServiceController } from './mails-service.controller';
import { MailsServiceService } from './mails-service.service';
import { RabbitMQModule } from './rabbitmq/rabbitmq.module';
import { RabbitMQTopologyModule } from './rabbitmq-topology/rabbitmq-topology.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigsModule } from './configs/configs.module';

@Module({
  imports: [
    RabbitMQModule,
    RabbitMQTopologyModule,
    PrismaModule,
    ConfigsModule,
  ],
  controllers: [MailsServiceController],
  providers: [MailsServiceService],
})
export class MailsServiceModule {}
