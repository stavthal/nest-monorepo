import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';

import { NetworkingService } from '../networking/networking.service';
import { AuthController } from './auth.controller';

@Module({
  imports: [
    ClientsModule.registerAsync([
      {
        name: 'AUTH_MS',
        inject: [ConfigService],
        useFactory: (config: ConfigService) => ({
          transport: Transport.TCP,
          options: {
            host: config.get<string>('auth.host'),
            port: config.get<number>('auth.port'),
          },
        }),
      },
    ]),
  ],
  controllers: [AuthController],
  providers: [NetworkingService],
})
export class AuthModule {}
