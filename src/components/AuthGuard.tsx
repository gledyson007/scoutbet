"use client"

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Activity } from 'lucide-react'
import { supabase } from '../lib/supabase'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [isAuthorized, setIsAuthorized] = useState(false)

  useEffect(() => {
    // Verifica a sessão atual no Supabase
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        // Se não tiver logado, expulsa para a tela de login
        router.push('/login')
      } else {
        // Se tiver logado, libera o acesso
        setIsAuthorized(true)
      }
    })
  }, [router])

  // Mostra uma tela de carregamento escurecida enquanto verifica
  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center">
        <Activity className="text-emerald-500 animate-spin mb-4" size={32} />
        <p className="text-slate-400 font-mono text-sm">Verificando credenciais...</p>
      </div>
    )
  }

  // Se passou na verificação, renderiza a página normalmente
  return <>{children}</>
}