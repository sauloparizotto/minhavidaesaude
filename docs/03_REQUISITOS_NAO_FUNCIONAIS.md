# Requisitos Não Funcionais

## RNF001 — Segurança

- Não permitir acesso a rotas internas sem login.
- Usar Supabase Auth.
- Manter RLS ativo no Supabase.
- Não expor chave `service_role` no frontend.
- Usar apenas chave pública/publishable no frontend.
- Não salvar dados sensíveis em LocalStorage manualmente.

## RNF002 — Privacidade

- Cada usuário deve acessar somente os próprios dados.
- Consultas devem filtrar por `profile_id`.
- O `profile_id` deve ser descoberto pelo `user_id` autenticado.
- Dados de saúde devem ser tratados como sensíveis.

## RNF003 — Usabilidade

- Interface simples.
- Formulários rápidos.
- Feedback visual após ações.
- Histórico visível nas telas de registro.
- Layout responsivo.

## RNF004 — Performance

- Carregar apenas os dados necessários.
- Históricos iniciais limitados a 10 registros.
- Evitar consultas sem filtro por usuário.

## RNF005 — Manutenibilidade

- Código organizado por páginas, componentes e lib.
- Arquivos principais:
  - `app/*`
  - `components/*`
  - `lib/supabase.ts`
  - `supabase/schema.sql`

## RNF006 — Portabilidade

- Aplicação deve rodar via Docker.
- Aplicação deve ser compatível com deploy em Vercel.
- Dependências devem estar declaradas em `package.json`.

## RNF007 — Observabilidade futura

Ainda não implementado no MVP, mas planejado:

- logs de erro frontend;
- monitoramento uptime;
- auditoria de ações sensíveis;
- alertas de falha.

## RNF008 — Compatibilidade

Ambiente atual previsto:

- Windows;
- VSCode;
- Docker Desktop;
- Docker Compose;
- Supabase;
- navegador moderno.
