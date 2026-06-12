import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AiTutorModule } from './modules/ai-tutor/ai-tutor.module';
import { DatabaseModule } from './modules/database/database.module';

@Module({
  imports: [
    // Activamos la carga de variables de entorno globalmente
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AiTutorModule,
    DatabaseModule,
    // Aquí irán cargando los módulos que crearemos (ai-tutor.module, student.module, etc.)
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}