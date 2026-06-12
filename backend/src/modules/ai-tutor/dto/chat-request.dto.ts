import { IsString, IsNotEmpty, IsOptional, IsUUID } from 'class-validator';

export class ChatRequestDto {
  @IsUUID('4', { message: 'El ID del estudiante debe ser un UUID válido.' })
  @IsNotEmpty({ message: 'Se requiere el ID del estudiante para gestionar su energía.' })
  userId: string; // 👈 NUEVO CAMPO OBLIGATORIO

  @IsString({ message: 'El mensaje debe ser texto.' })
  @IsNotEmpty({ message: 'No puedes enviar un mensaje vacío al tutor.' })
  message: string;

  @IsString()
  @IsOptional()
  studentContext?: string; 
}