import { Trophy, Activity, BarChart2, AlertCircle } from 'lucide-react';
import { getTodaysMatchesWithOdds } from '../services/api';
import AuthGuard from '../components/AuthGuard';
import LogoutButton from '../components/LogoutButton';
import FavoriteButton from '../components/FavoriteButton';
import Navbar from '../components/Navbar';

// O Next.js permite que o componente seja "async", o que facilita muito a busca de dados!
export default async function Dashboard() {
  
  // 1. Tenta buscar os dados reais da API
  const apiMatches = await getTodaysMatchesWithOdds();
  
  // 2. Estrutura de fallback (se não tiver chave da API, mostra esses jogos de teste)
  const matches = apiMatches && apiMatches.length > 0 ? apiMatches : [
    {
      fixture: { id: 1 },
      teams: {
        home: { name: 'Flamengo', logo: 'https://media.api-sports.io/football/teams/127.png' },
        away: { name: 'Palmeiras', logo: 'https://media.api-sports.io/football/teams/121.png' }
      },
      odds: { home: '2.10', draw: '3.40', away: '3.15' }
    },
    {
      fixture: { id: 2 },
      teams: {
        home: { name: 'Real Madrid', logo: 'https://media.api-sports.io/football/teams/541.png' },
        away: { name: 'Barcelona', logo: 'https://media.api-sports.io/football/teams/529.png' }
      },
      odds: { home: '1.95', draw: '3.80', away: '3.50' }
    }
  ];

  return (
    <AuthGuard>
      <main className="min-h-screen p-6 md:p-12 max-w-7xl mx-auto">
        
        {/* Cabeçalho */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-slate-800 pb-6 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold tracking-tight">
              SCOUT<span className="text-emerald-500">BET</span>
            </h1>
            <p className="text-slate-400 text-sm mt-1">Seu radar de valor no mercado esportivo.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-full border border-emerald-500/20">
              <Activity size={18} className="animate-pulse" />
              <span className="font-semibold text-sm tracking-wide">Monitorando Ao Vivo</span>
            </div>
            <LogoutButton />
          </div>
        </header>

        {/* Seção Principal - Jogos do Dia */}
        <section>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-6 gap-4">
            <div className="flex items-center gap-3">
              <Trophy className="text-emerald-500" size={24} />
              <h2 className="text-2xl font-bold">Jogos de Hoje</h2>
            </div>
            
            {/* Aviso visual de que estamos usando o Mock */}
            {(!apiMatches || apiMatches.length === 0) && (
              <div className="flex items-center gap-2 text-amber-500 text-sm bg-amber-500/10 px-3 py-2 rounded-lg border border-amber-500/20">
                <AlertCircle size={16} />
                <span>Usando dados de demonstração (API Key não configurada)</span>
              </div>
            )}
          </div>

          {/* 3. O Loop (.map) que renderiza um card dinâmico para cada jogo */}
          <div className="flex flex-col gap-4">
            {matches.map((match: any) => (
              <div key={match.fixture.id} className="bg-slate-900 border border-slate-800 rounded-xl p-4 md:p-6 hover:border-emerald-500/50 transition-all group cursor-pointer shadow-lg hover:shadow-emerald-500/5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                  
                  {/* Times e Escudos (Agora usando imagens dinâmicas) */}
                  <div className="flex items-center gap-4 w-full md:w-auto justify-center md:justify-start">
                    <div className="flex items-center gap-3 w-32 md:w-40 justify-end">
                      <p className="font-bold text-base md:text-lg text-right truncate">{match.teams.home.name}</p>
                      <img src={match.teams.home.logo} alt={match.teams.home.name} className="w-8 h-8 object-contain" />
                    </div>
                    
                    <div className="text-emerald-500 font-bold text-lg md:text-xl px-3 md:px-4 py-1 bg-slate-950 rounded-lg shadow-inner">
                      VS
                    </div>
                    
                    <div className="flex items-center gap-3 w-32 md:w-40 justify-start">
                      <img src={match.teams.away.logo} alt={match.teams.away.name} className="w-8 h-8 object-contain" />
                      <p className="font-bold text-base md:text-lg text-left truncate">{match.teams.away.name}</p>
                    </div>
                  </div>

                  {/* Área de Odds (Agora vindo da API) */}
                  <div className="flex items-center gap-4 w-full md:w-auto justify-center">
                    {/* 4. O Botão de Favoritar aqui! */}
                    <FavoriteButton 
                      fixtureId={match.fixture.id} 
                      teamHome={match.teams.home.name} 
                      teamAway={match.teams.away.name}
                    />
                    <div className="flex gap-2 w-full md:w-auto">
                      <button className="flex-1 md:flex-none bg-slate-950 border border-slate-700 px-3 md:px-4 py-2 rounded-lg text-sm font-mono text-slate-300 hover:border-emerald-500 transition-colors">
                        1: <span className="text-emerald-400">{match.odds?.home || '-'}</span>
                      </button>
                      <button className="flex-1 md:flex-none bg-slate-950 border border-slate-700 px-3 md:px-4 py-2 rounded-lg text-sm font-mono text-slate-300 hover:border-emerald-500 transition-colors">
                        X: <span className="text-emerald-400">{match.odds?.draw || '-'}</span>
                      </button>
                      <button className="flex-1 md:flex-none bg-slate-950 border border-slate-700 px-3 md:px-4 py-2 rounded-lg text-sm font-mono text-slate-300 hover:border-emerald-500 transition-colors">
                        2: <span className="text-emerald-400">{match.odds?.away || '-'}</span>
                      </button>
                    </div>
                    
                    <button className="bg-emerald-600 hover:bg-emerald-500 text-white p-2 md:p-3 rounded-lg transition-colors hidden md:flex items-center justify-center">
                      <BarChart2 size={20} />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </AuthGuard>
  );
}