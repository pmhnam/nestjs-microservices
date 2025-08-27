import { Module } from '@nestjs/common';
import { AuthServiceController } from './auth-service.controller';
import { AuthServiceService } from './auth-service.service';
import { PrismaModule } from './prisma/prisma.module';
import { RabbitMQModule } from './rabbitmq/rabbitmq.module';
import { ConfigsModule } from './configs/configs.module';
import { RabbitMQTopologyModule } from './rabbitmq-topology/rabbitmq-topology.module';
import { JwtModule } from './jwt/jwt.module';
import { PasswordModule } from './password/password.module';

@Module({
  imports: [
    ConfigsModule,
    RabbitMQModule,
    PrismaModule,
    RabbitMQTopologyModule,
    JwtModule,
    PasswordModule,
  ],
  controllers: [AuthServiceController],
  providers: [AuthServiceService],
})
export class AuthServiceModule {}
