import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import appConfig from 'config/app.config';
import microservicesConfig from 'config/microservices.config';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from 'apps/authentication/src/authentication.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, microservicesConfig],
    }),
    AuthModule,
    AuthenticationModule
  ],
  controllers: [GatewayController],
  providers: [GatewayService],
})
export class GatewayModule {}
