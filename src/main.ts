import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {

  const app = await NestFactory.create(AppModule);
  
  app.enableCors();
  app.setGlobalPrefix('api/v1');

  const config = new DocumentBuilder()
  .setTitle('API Documentacion de Cocina con NestJS / Prisma / MySQL')
  .setDescription('API Documentacion de Cocina con NestJS / Prisma / MySQL')
  .setVersion('1.0')
  .addTag('Categorias')
  .addTag('Recetas')
  .addTag('Contacto')
  .addTag('Usuarios')
  .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // 'api-docs' is the path where Swagger UI will be accessible

  await app.listen(process.env.PORT_APP ?? 3000);
}
bootstrap();
