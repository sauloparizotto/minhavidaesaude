# Arquitetura Técnica

## 1. Visão geral

```text
Navegador
  ↓
Next.js / React
  ↓
Supabase JS Client
  ↓
Supabase Auth + PostgreSQL + Storage
```

## 2. Estrutura de diretórios esperada

```text
C:\dev\www\minhavidaesaude
├── app
│   ├── cadastro
│   ├── checkin
│   ├── dashboard
│   ├── exames
│   ├── login
│   ├── onboarding
│   ├── saude-fisica
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components
│   ├── AuthGuard.tsx
│   ├── Card.tsx
│   ├── Nav.tsx
│   └── Shell.tsx
├── lib
│   └── supabase.ts
├── supabase
│   └── schema.sql
├── docs
├── Dockerfile
├── docker-compose.yml
├── .dockerignore
├── .env.example
├── .env.local
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## 3. Frontend

### Tecnologias

- Next.js
- React
- TypeScript
- Tailwind CSS

### Páginas implementadas

- `app/page.tsx`
- `app/cadastro/page.tsx`
- `app/login/page.tsx`
- `app/onboarding/page.tsx`
- `app/dashboard/page.tsx`
- `app/checkin/page.tsx`
- `app/saude-fisica/page.tsx`
- `app/exames/page.tsx`

## 4. Componentes

### `AuthGuard.tsx`

Responsável por:

- verificar sessão;
- redirecionar usuário não autenticado para `/login`;
- exibir tela de carregamento enquanto verifica.

### `Shell.tsx`

Responsável por:

- envolver telas internas;
- aplicar `AuthGuard`;
- renderizar menu lateral;
- renderizar conteúdo.

### `Nav.tsx`

Responsável por:

- navegação interna;
- botão de logout.

### `Card.tsx`

Componente visual para cards.

## 5. Supabase

### `lib/supabase.ts`

Usa:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
```

A aplicação deve usar a chave pública/publishable do Supabase no frontend.

## 6. Docker

### `Dockerfile`

Imagem base:

```text
node:22-alpine
```

### `docker-compose.yml`

Serviço principal:

```text
web
```

Porta:

```text
3000:3000
```

## 7. Tailwind

A aplicação foi ajustada para Tailwind atual com:

```text
@tailwindcss/postcss
```

E `app/globals.css` usando:

```css
@import "tailwindcss";
```

## 8. Deploy

Deploy recomendado:

- GitHub como repositório.
- Vercel como hospedagem.
- Supabase como backend.
- Domínio: `www.minhavidaesaude.com.br`.

## 9. Próxima melhoria técnica

Implementar middleware/server-side auth para proteção mais robusta de rotas.
