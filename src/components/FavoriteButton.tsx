"use client"

import { useState, useEffect } from 'react'
import { Star } from 'lucide-react'
import { supabase } from '../lib/supabase'

interface FavoriteButtonProps {
  fixtureId: number
  teamHome: string
  teamAway: string
}

export default function FavoriteButton({ fixtureId, teamHome, teamAway }: FavoriteButtonProps) {
  const [isFavorite, setIsFavorite] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkFavoriteStatus()
  }, [])

  // Verifica no banco de dados se esse jogo já é favorito do usuário atual
  const checkFavoriteStatus = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    const { data, error } = await supabase
      .from('user_favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('fixture_id', fixtureId)
      .single()

    if (data) setIsFavorite(true)
    setLoading(false)
  }

  // Adiciona ou remove dos favoritos
  const toggleFavorite = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    // Otimismo na UI: muda a cor da estrela na hora, antes mesmo do banco responder
    const previousState = isFavorite
    setIsFavorite(!isFavorite)

    if (!previousState) {
      // Inserir no banco
      const { error } = await supabase.from('user_favorites').insert({
        user_id: user.id,
        fixture_id: fixtureId,
        team_home: teamHome,
        team_away: teamAway
      })
      if (error) setIsFavorite(previousState) // Se der erro, desfaz a animação
    } else {
      // Remover do banco
      const { error } = await supabase
        .from('user_favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('fixture_id', fixtureId)
      
      if (error) setIsFavorite(previousState)
    }
  }

  if (loading) return <div className="w-6 h-6 animate-pulse bg-slate-800 rounded-full"></div>

  return (
    <button 
      onClick={toggleFavorite}
      className="p-2 transition-colors hover:bg-slate-800 rounded-full group"
      title={isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
    >
      <Star 
        size={22} 
        className={`transition-all ${
          isFavorite 
            ? "fill-amber-400 text-amber-400 scale-110" 
            : "text-slate-500 group-hover:text-amber-400/50"
        }`} 
      />
    </button>
  )
}