import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import appConfig from 'config/app.config';
import microservicesConfig from 'config/microservices.config';
import { ConfigModule } from '@nestjs/config';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, microservicesConfig],
    })
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {}
