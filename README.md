<div align="center">

# ⚽ SCOUT<span style="color:#10b981">BET</span>

### Seu radar de valor no mercado esportivo

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)](https://supabase.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

---

**ScoutBet** é uma plataforma de análise esportiva em tempo real que cruza dados de partidas com odds de casas de apostas, permitindo que você identifique oportunidades de valor no mercado esportivo — tudo em um painel elegante, escuro e profissional.

</div>

---

## ✨ Funcionalidades

| Recurso | Descrição |
|---|---|
| 🏟️ **Jogos ao Vivo** | Exibe todos os jogos do dia com escudos, times e status em tempo real |
| 📊 **Odds Integradas** | Cotações 1x2 da Bet365 exibidas diretamente em cada card de partida |
| ⭐ **Sistema de Favoritos** | Favorite jogos de interesse e acompanhe-os na página dedicada |
| 🔐 **Autenticação Completa** | Login e cadastro com e-mail/senha via Supabase Auth |
| 📱 **Design Responsivo** | Interface otimizada para desktop e mobile |
| 🌙 **Dark Mode Premium** | Interface escura com acentos em verde esmeralda |

---

## 🧰 Stack Tecnológica

```
📦 scoutbet
├── ⚡ Next.js 16         → Framework React com App Router e Server Components
├── ⚛️  React 19           → Biblioteca de UI com componentes assíncronos
├── 🎨 Tailwind CSS 4     → Estilização utilitária de última geração
├── 🔑 Supabase           → Autenticação + Banco de Dados PostgreSQL
├── 🌐 API-Football       → Dados reais de partidas e odds (api-sports.io)
├── 📈 Recharts           → Visualização de dados em gráficos
├── 🎯 Lucide React       → Ícones modernos e consistentes
├── 📅 date-fns           → Manipulação de datas
└── 🔗 Axios              → Cliente HTTP para chamadas à API
```

---

## 🏗️ Arquitetura do Projeto

```
src/
├── app/                        # App Router (Next.js 16)
│   ├── layout.tsx              # Layout global com Navbar e fonte Inter
│   ├── page.tsx                # 🏠 Dashboard — Jogos do Dia + Odds
│   ├── global.css              # Estilos globais e scrollbar customizada
│   ├── login/
│   │   └── page.tsx            # 🔐 Tela de Login / Cadastro
│   └── favoritos/
│       └── page.tsx            # ⭐ Página de Jogos Favoritos
│
├── components/
│   ├── AuthGuard.tsx           # 🛡️ Proteção de rotas autenticadas
│   ├── FavoriteButton.tsx      # ⭐ Botão de favoritar com optimistic UI
│   ├── LogoutButton.tsx        # 🚪 Botão de logout
│   └── Navbar.tsx              # 🧭 Barra de navegação global
│
├── lib/
│   └── supabase.ts             # 🔌 Cliente Supabase configurado
│
└── services/
    └── api.ts                  # 🌐 Integração com API-Football + Odds
```

---

## 🔄 Como Funciona

```mermaid
flowchart LR
    A["🌐 API-Football"] -->|Partidas do dia| B["⚙️ api.ts"]
    A -->|Odds Bet365 1x2| B
    B -->|Cruza dados| C["📄 page.tsx"]
    C -->|Renderiza cards| D["👤 Usuário"]
    D -->|Favorita jogo| E["🔑 Supabase"]
    E -->|Persiste favoritos| F["⭐ /favoritos"]
```

1. **Busca de Dados** — O serviço `api.ts` consulta a API-Football para obter os jogos do dia e as odds da Bet365 (mercado 1x2).
2. **Cruzamento Inteligente** — As odds são mapeadas para cada partida correspondente pelo `fixture.id`.
3. **Renderização Server-Side** — O dashboard usa Server Components do Next.js para buscar os dados diretamente no servidor.
4. **Favoritos em Tempo Real** — O botão de favoritar usa *optimistic UI*: a estrela muda instantaneamente enquanto o Supabase persiste no banco em background.
5. **Rotas Protegidas** — O `AuthGuard` verifica a sessão do Supabase antes de liberar acesso ao conteúdo.

---

## 🚀 Primeiros Passos

### Pré-requisitos

- **Node.js** 18+ instalado
- Conta gratuita no [Supabase](https://supabase.com)
- Chave da [API-Football](https://www.api-football.com/) *(opcional — sem ela, o app usa dados de demonstração)*

### 1. Clone o repositório

```bash
git clone https://github.com/seu-usuario/scoutbet.git
cd scoutbet
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
# 🔑 Supabase
NEXT_PUBLIC_SUPABASE_URL=https://seu-projeto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui

# ⚽ API-Football
NEXT_PUBLIC_API_FOOTBALL_KEY=sua-chave-api-football
NEXT_PUBLIC_API_FOOTBALL_HOST=v3.football.api-sports.io
```

### 4. Configure o Supabase

Crie a tabela `user_favorites` no seu projeto Supabase:

```sql
CREATE TABLE user_favorites (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  fixture_id INTEGER NOT NULL,
  team_home TEXT NOT NULL,
  team_away TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Habilite Row Level Security
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

-- Política: cada usuário só vê/edita seus próprios favoritos
CREATE POLICY "Usuários gerenciam seus favoritos"
  ON user_favorites FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```

### 5. Rode o servidor de desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador. 🎉

---

## 📸 Páginas do App

| Página | Rota | Descrição |
|---|---|---|
| 🔐 Login | `/login` | Tela de autenticação com formulário de e-mail/senha |
| 🏠 Dashboard | `/` | Painel principal com jogos do dia e odds ao vivo |
| ⭐ Favoritos | `/favoritos` | Grid de jogos favoritados pelo usuário |

---

## 🛡️ Segurança

- **Autenticação** gerenciada pelo Supabase Auth (JWT)
- **Row Level Security (RLS)** garante que cada usuário só acessa seus próprios dados
- **Rotas protegidas** via componente `AuthGuard` no client-side
- **Variáveis sensíveis** isoladas em `.env.local` (fora do controle de versão)

---

## 📝 Scripts Disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run start` | Inicia o servidor de produção |
| `npm run lint` | Executa o ESLint para análise de código |

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir uma **issue** ou enviar um **pull request**.

1. Faça um fork do projeto
2. Crie sua branch (`git checkout -b feature/minha-feature`)
3. Commit suas mudanças (`git commit -m 'feat: minha nova feature'`)
4. Push para a branch (`git push origin feature/minha-feature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto é de uso privado. Todos os direitos reservados.

---

<div align="center">

**Feito com 💚 e ☕ por [Gledyson](https://github.com/gledyson)**

*Estatísticas que se transformam em Greens.* 🎯

</div>
