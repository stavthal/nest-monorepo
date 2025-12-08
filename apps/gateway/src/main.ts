import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger/dist/swagger-module';
import { DocumentBuilder } from '@nestjs/swagger/dist/document-builder';
import { AppLogger } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(GatewayModule);
  
  const logger = app.get(AppLogger);
  app.useLogger(logger);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    })
  )

  app.setGlobalPrefix('api/v1');

  const config = new DocumentBuilder()
    .setTitle('Gateway API')
    .setDescription('Public API Gateway for the NestJS Challenge')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);

  await app.listen(process.env.HTTP_PORT ?? 3000);
}
bootstrap();
