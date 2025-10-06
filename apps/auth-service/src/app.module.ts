import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { ConfigsModule } from './configs/configs.module';

@Module({
  imports: [ConfigsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AuthServiceModule {}
