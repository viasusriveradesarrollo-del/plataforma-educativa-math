import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilitar CORS para que el Frontend (Next.js) pueda conectarse
  app.enableCors({
    origin: '*', // En producción pondremos la URL real del frontend
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  });

  // ACTIVAR VALIDACIONES GLOBALES (DTOs)
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, // Elimina datos que no estén en el DTO
    forbidNonWhitelisted: true, // Lanza error si envían basura extra
  }));

  // Usar el puerto del .env o el 3001 por defecto
  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 Backend Nodus corriendo en puerto: ${port}`);
}
bootstrap();