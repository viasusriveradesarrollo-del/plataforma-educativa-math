import { Module, Global } from '@nestjs/common';
import { SupabaseProvider } from './supabase.provider';

@Global() // 👈 Esto hace que Supabase esté disponible en toda la app sin re-importar
@Module({
  providers: [SupabaseProvider],
  exports: [SupabaseProvider],
})
export class DatabaseModule {}