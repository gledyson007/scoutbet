"use client"

import { LogOut } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { supabase } from '../lib/supabase'

export default function LogoutButton() {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  return (
    <button 
      onClick={handleLogout}
      className="flex items-center gap-2 text-slate-400 hover:text-red-400 transition-colors text-sm font-semibold"
    >
      <LogOut size={18} />
      <span>Sair</span>
    </button>
  )
}
