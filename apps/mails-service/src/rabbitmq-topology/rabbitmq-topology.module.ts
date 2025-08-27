import { Module } from '@nestjs/common';
import { RabbitMQTopologyService } from './rabbitmq-topology.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
  providers: [RabbitMQTopologyService],
})
export class RabbitMQTopologyModule {}
