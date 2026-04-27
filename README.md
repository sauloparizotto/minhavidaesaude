# Minha Vida e Saúde — Primeiro Deploy

Este pacote contém uma primeira versão deployável do MVP.

## O que já vem pronto

- Landing page
- Cadastro
- Login
- Onboarding
- Dashboard
- Check-in diário
- Saúde física
- Upload de exames
- Integração Supabase
- SQL inicial para Supabase
- Estrutura para deploy na Vercel

## Passo 1 — Criar projeto no Supabase

1. Acesse Supabase.
2. Crie um novo projeto.
3. Vá em SQL Editor.
4. Execute o arquivo `supabase/schema.sql`.

## Passo 2 — Configurar variáveis

Crie um arquivo `.env.local` com base no `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anon
```

## Passo 3 — Rodar localmente

```bash
npm install
npm run dev
```

Acesse:

```text
http://localhost:3000
```

## Passo 4 — Primeiro deploy na Vercel

1. Suba este projeto para um repositório GitHub.
2. Acesse a Vercel.
3. Importe o repositório.
4. Configure as variáveis de ambiente.
5. Clique em Deploy.

## Passo 5 — Domínio

Na Vercel, adicione:

```text
www.minhavidaesaude.com.br
```

Depois configure o DNS no provedor do domínio.

## Observação importante

Este MVP ainda não é um produto médico validado. Ele serve para registro, organização e acompanhamento pessoal.
