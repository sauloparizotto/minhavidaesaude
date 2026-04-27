# Changelog MVP

## Versão atual — MVP local deploy-ready

### Criado

- Projeto Next.js.
- Landing page.
- Cadastro.
- Login.
- Onboarding.
- Dashboard.
- Check-in.
- Saúde física.
- Exames.
- Componentes visuais.
- Supabase client.
- SQL inicial.
- Dockerfile.
- Docker Compose.
- Documentação.

### Alterado

- Fluxo de cadastro passou a respeitar confirmação obrigatória de e-mail.
- Cadastro não redireciona mais diretamente para onboarding.
- Uso de `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
- Ajuste Tailwind para pacote `@tailwindcss/postcss`.

### Adicionado

- Logout.
- AuthGuard.
- Proteção de rotas privadas.
- Histórico de check-ins.
- Histórico de saúde física.
- Dashboard dinâmico com últimos registros.
- Score diário simples.

### Problemas resolvidos

- Docker Desktop engine não iniciado.
- Dockerfile vazio.
- Tailwind PostCSS incompatível.
- Acesso indevido a `/dashboard` sem login.
- Falta de visualização dos registros salvos.

### Próximos itens

- Middleware/server-side auth.
- Políticas de Storage mais robustas.
- Sono.
- Alimentação.
- Saúde mental expandida.
- Profissionais vinculados.
- Termos de uso.
- Política de privacidade.
- Deploy Vercel.
