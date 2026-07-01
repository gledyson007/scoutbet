import axios from 'axios';
import { format } from 'date-fns';

export const footballApi = axios.create({
  baseURL: 'https://v3.football.api-sports.io',
  headers: {
    'x-apisports-key': process.env.NEXT_PUBLIC_API_FOOTBALL_KEY,
    'x-apisports-host': process.env.NEXT_PUBLIC_API_FOOTBALL_HOST,
  },
});

export async function getTodaysMatchesWithOdds() {
  try {
    const today = format(new Date(), 'yyyy-MM-dd');
    
    // 1. Busca os jogos do dia
    const matchesRes = await footballApi.get('/fixtures', {
      params: { date: today, timezone: 'America/Sao_Paulo' },
    });
    const matches = matchesRes.data.response;

    // 2. Busca as odds do dia (Bookmaker 8 = Bet365, Bet 1 = Vencedor da Partida 1x2)
    const oddsRes = await footballApi.get('/odds', {
      params: { date: today, bookmaker: 8, bet: 1 },
    });
    const oddsData = oddsRes.data.response;

    // 3. Cruza os dados: Encontra a odd correspondente para cada jogo
    const matchesWithOdds = matches.map((match: any) => {
      const matchOdds = oddsData.find((o: any) => o.fixture.id === match.fixture.id);
      
      // Objeto padrão caso o jogo ainda não tenha odds abertas
      let extractedOdds = { home: '-', draw: '-', away: '-' };
      
      if (matchOdds && matchOdds.bookmakers[0]?.bets[0]?.values) {
        const values = matchOdds.bookmakers[0].bets[0].values;
        // Mapeia os valores exatos
        extractedOdds.home = values.find((v: any) => v.value === 'Home')?.odd || '-';
        extractedOdds.draw = values.find((v: any) => v.value === 'Draw')?.odd || '-';
        extractedOdds.away = values.find((v: any) => v.value === 'Away')?.odd || '-';
      }

      return { ...match, odds: extractedOdds };
    });

    return matchesWithOdds;
  } catch (error) {
    console.error("Erro ao buscar dados ou odds:", error);
    return [];
  }
}