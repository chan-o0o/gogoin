// lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

// .env.local에 저장한 정보를 불러와서 Supabase와 연결합니다.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);