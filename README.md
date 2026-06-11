# Luxo Imóveis

Site institucional de imobiliária de luxo, desenvolvido com React + TypeScript + Vite. Apresenta um portfólio de imóveis exclusivos em todo o Brasil com design premium, animações fluidas e experiência de usuário refinada.

## Tecnologias

- **React 19** + **TypeScript**
- **Vite 8** — build tooling
- **Tailwind CSS 4** — estilização
- **Framer Motion** — animações
- **Lucide React** — ícones
- **Inter** + **Playfair Display** — tipografia

## Funcionalidades

- Hero com busca por cidade, bairro ou tipo de imóvel
- Listagem de imóveis com filtros por região (São Paulo, Rio de Janeiro, Interior, Litoral) e tipo (venda / locação)
- Seções: Estatísticas, Sobre, Serviços, Por que nos escolher, Depoimentos, Contato
- Botão flutuante de WhatsApp
- Cursor customizado
- Design responsivo com tema escuro e paleta dourada

## Pré-requisitos

- Node.js 18+
- npm ou pnpm

## Instalação e uso

```bash
# Instalar dependências
npm install

# Servidor de desenvolvimento
npm run dev

# Build de produção
npm run build

# Preview do build
npm run preview

# Lint
npm run lint
```

## Estrutura

```
src/
├── components/     # Seções da página (Hero, Properties, About, etc.)
├── data/
│   └── properties.ts   # Dados dos imóveis
├── App.tsx
└── main.tsx
```

## Personalização

Para substituir os imóveis, edite `src/data/properties.ts`. Cada imóvel aceita os campos `title`, `location`, `region`, `price`, `area`, `bedrooms`, `bathrooms`, `tag`, `type` (venda | locacao) e `img`.
