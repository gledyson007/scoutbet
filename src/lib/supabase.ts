import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '⚠️ Variáveis do Supabase não configuradas! Crie um arquivo .env.local na raiz do projeto com:\n' +
    'NEXT_PUBLIC_SUPABASE_URL=sua_url_aqui\n' +
    'NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_aqui'
  )
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)