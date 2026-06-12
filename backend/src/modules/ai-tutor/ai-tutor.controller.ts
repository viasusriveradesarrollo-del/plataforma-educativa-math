import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AiTutorService } from './ai-tutor.service';
import { ChatRequestDto } from './dto/chat-request.dto';

@Controller('ai-tutor')
export class AiTutorController {
  constructor(private readonly aiTutorService: AiTutorService) {}

  @Post('chat')
  @HttpCode(HttpStatus.OK)
  async chatWithTutor(@Body() chatRequestDto: ChatRequestDto) {
    const { userId, message, studentContext } = chatRequestDto;

    // Llamamos al método que gestiona Energía + IA
    const aiResponse = await this.aiTutorService.processStudentMessage(
      userId,
      message,
      studentContext || 'Contexto general'
    );

    return {
      success: true,
      data: aiResponse,
      timestamp: new Date().toISOString(),
    };
  }
}