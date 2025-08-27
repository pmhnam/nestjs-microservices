import { Module } from '@nestjs/common';
import { RabbitMQTopologyService } from './rabbitmq-topology.service';

@Module({
  providers: [RabbitMQTopologyService],
})
export class RabbitMQTopologyModule {}
