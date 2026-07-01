import Link from 'next/link'
import { Home, Star } from 'lucide-react'
import LogoutButton from './LogoutButton'

export default function Navbar() {
  return (
    <nav className="bg-slate-950 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Lado Esquerdo: Logo e Links */}
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-extrabold tracking-tight">
            SCOUT<span className="text-emerald-500">BET</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Home size={18} />
              Jogos de Hoje
            </Link>
            
            <Link 
              href="/favoritos" 
              className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-emerald-400 transition-colors"
            >
              <Star size={18} />
              Meus Favoritos
            </Link>
          </div>
        </div>

        {/* Lado Direito: Ações do Usuário */}
        <div>
          <LogoutButton />
        </div>

      </div>
    </nav>
  )
}