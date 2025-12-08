import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import appConfig from 'config/app.config';
import microservicesConfig from 'config/microservices.config';
import { MongooseModule } from '@nestjs/mongoose';
import { UserModule } from './user/user.module';
import databaseConfig from 'config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, microservicesConfig, databaseConfig],
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (ConfigService: ConfigService) => ({
        uri: ConfigService.get<string>('MONGO_URI'),
      }),
    }),
    UserModule,
  ],
  controllers: [],
  providers: [],
})
export class AuthenticationModule {}
