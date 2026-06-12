import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export const SUPABASE_CLIENT = 'SUPABASE_CLIENT';

export const SupabaseProvider: Provider = {
  provide: SUPABASE_CLIENT,
  useFactory: (configService: ConfigService) => {
    const supabaseUrl = configService.get<string>('SUPABASE_URL');
    const supabaseKey = configService.get<string>('SUPABASE_SERVICE_ROLE_KEY'); // Usamos la llave maestra para poder descontar energía

    if (!supabaseUrl || !supabaseKey) {
      throw new Error('Supabase URL o Key no encontradas en .env');
    }

    return createClient(supabaseUrl, supabaseKey);
  },
  inject: [ConfigService],
};