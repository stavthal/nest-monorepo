import { Module } from '@nestjs/common';
import { GatewayController } from './gateway.controller';
import { GatewayService } from './gateway.service';
import appConfig from 'config/app.config';
import microservicesConfig from 'config/microservices.config';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthenticationModule } from 'apps/authentication/src/authentication.module';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AuthModule } from './auth/auth.module';
import { HealthModule } from 'apps/authentication/src/health/health.module';
import { ThrottlerModule } from '@nestjs/throttler';
import { AppLogger } from '@app/common';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, microservicesConfig],
    }),
    ThrottlerModule.forRoot([{
      ttl: 60000, // 1 minute
      limit: 30, // 30 requests
    }]),
    AuthModule,
    AuthenticationModule,
    HealthModule,
  ],
  controllers: [GatewayController],
  providers: [GatewayService, AppLogger],
})
export class GatewayModule {}
