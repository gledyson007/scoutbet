"use client"

import { useState, useEffect } from 'react'
import { Star, AlertCircle, Activity } from 'lucide-react'
import AuthGuard from '../../components/AuthGuard'
import { supabase } from '../../lib/supabase'

export default function FavoritosPage() {
  const [favorites, setFavorites] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFavorites() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('user_favorites')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        console.error("Erro ao buscar favoritos:", error)
      } else {
        setFavorites(data || [])
      }
      setLoading(false)
    }

    fetchFavorites()
  }, [])

  return (
    <AuthGuard>
      <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto bg-slate-950">
        
        {/* Cabeçalho */}
        <header className="mb-10 border-b border-slate-800 pb-6">
          <h1 className="text-3xl font-extrabold tracking-tight flex items-center gap-3">
            <Star className="text-amber-400 fill-amber-400" size={32} />
            Meus Jogos Monitorados
          </h1>
          <p className="text-slate-400 text-sm mt-2">
            Acompanhe de perto as oportunidades que você separou.
          </p>
        </header>

        {/* Lista de Favoritos */}
        <section>
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Activity className="text-emerald-500 animate-spin mb-4" size={32} />
              <p className="text-slate-400 font-mono text-sm">Carregando favoritos...</p>
            </div>
          ) : favorites.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-500 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
              <AlertCircle size={48} className="mb-4 opacity-50" />
              <p className="text-lg">Você ainda não tem nenhum jogo favoritado.</p>
              <a href="/" className="mt-4 text-emerald-500 hover:text-emerald-400 transition-colors">
                Voltar para o painel de jogos
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favorites.map((game) => (
                <div key={game.id} className="bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-amber-500/50 transition-all shadow-lg group">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded">
                      ID: {game.fixture_id}
                    </span>
                    <Star className="text-amber-400 fill-amber-400" size={18} />
                  </div>
                  
                  <div className="flex flex-col gap-3 text-lg font-bold">
                    <div className="flex justify-between items-center">
                      <span className="truncate pr-2">{game.team_home}</span>
                      <span className="text-slate-500 text-sm font-normal">Casa</span>
                    </div>
                    <div className="h-px w-full bg-slate-800 my-1"></div>
                    <div className="flex justify-between items-center">
                      <span className="truncate pr-2">{game.team_away}</span>
                      <span className="text-slate-500 text-sm font-normal">Fora</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </main>
    </AuthGuard>
  )
}