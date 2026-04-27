# Prompt Mestre — Regerar Aplicação em Outra LLM

Use este prompt para pedir a outra LLM gerar uma aplicação compatível com o MVP atual.

```text
Você é um arquiteto de software sênior especialista em Next.js, React, TypeScript, Tailwind CSS, Supabase, PostgreSQL, Supabase Auth, Supabase Storage, Docker e SaaS HealthTech.

Crie uma aplicação web chamada "Minha Vida e Saúde".

OBJETIVO
Criar um MVP funcional para uma plataforma pessoal de saúde integral, onde o usuário possa criar conta, confirmar e-mail, fazer login, completar perfil, acessar dashboard, registrar check-ins, registrar saúde física, visualizar históricos e enviar exames.

STACK OBRIGATÓRIA
- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase JS Client
- Supabase Auth
- Supabase PostgreSQL
- Supabase Storage
- Docker
- Docker Compose

VARIÁVEIS DE AMBIENTE
Usar:
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Não usar service_role no frontend.

ROTAS
Criar as seguintes rotas:
- /
- /cadastro
- /login
- /onboarding
- /dashboard
- /checkin
- /saude-fisica
- /exames

FLUXO DE AUTENTICAÇÃO
O Supabase deve estar com confirmação de e-mail habilitada.
O fluxo correto é:
1. Usuário cadastra em /cadastro
2. Sistema envia e-mail de confirmação
3. Usuário confirma e-mail
4. Usuário vai para /login
5. Usuário faz login
6. Usuário acessa /dashboard
7. Se precisar completar perfil, usa /onboarding

CADASTRO
Tela /cadastro:
- e-mail
- senha
- botão cadastrar
- usar supabase.auth.signUp
- usar emailRedirectTo para /login
- após sucesso, mostrar mensagem:
"Cadastro criado. Verifique seu e-mail, confirme sua conta e depois faça login."
- não redirecionar automaticamente para onboarding.

LOGIN
Tela /login:
- e-mail
- senha
- usar supabase.auth.signInWithPassword
- redirecionar para /dashboard após sucesso
- mostrar erro quando houver falha

LOGOUT
Criar botão "Sair" no menu interno:
- usar supabase.auth.signOut()
- redirecionar para /login

PROTEÇÃO DE ROTAS
Criar componente AuthGuard:
- usar supabase.auth.getSession()
- se não houver sessão, router.replace("/login")
- exibir "Verificando acesso..." enquanto valida
- usar AuthGuard no Shell das telas internas
- proteger /onboarding também

COMPONENTES
Criar:
- AuthGuard
- Shell
- Nav
- Card

MENU INTERNO
Itens:
- Dashboard
- Check-in
- Saúde Física
- Exames
- Sair

ONBOARDING
Tela /onboarding:
- protegida por AuthGuard
- campos:
  - nome completo
  - objetivo principal de saúde
- salvar em profiles:
  - user_id
  - full_name
  - main_goal
- redirecionar para /dashboard

DASHBOARD
Tela /dashboard:
- protegida
- buscar profile pelo user_id
- buscar último daily_checkins
- buscar último health_metrics
- exibir:
  - score do dia
  - humor
  - sono
  - energia
  - último check-in
  - última saúde física
  - ações rápidas
  - aviso:
"Este aplicativo não substitui consulta médica, diagnóstico ou tratamento profissional. Use as informações como apoio ao acompanhamento da sua saúde."

SCORE
Calcular com:
média de:
- mood_score
- energy_score
- sleep_quality_score
- motivation_score
- 10 - anxiety_score
- 10 - pain_score

CHECK-IN
Tela /checkin:
- protegida
- sliders 0 a 10:
  - mood_score
  - energy_score
  - anxiety_score
  - sleep_quality_score
  - pain_score
  - motivation_score
- notes
- salvar em daily_checkins
- usar profile_id do usuário autenticado
- usar upsert com conflito profile_id,checkin_date
- exibir histórico recente dos últimos 10 registros

SAÚDE FÍSICA
Tela /saude-fisica:
- protegida
- campos:
  - weight_kg
  - systolic_pressure
  - diastolic_pressure
  - resting_heart_rate
  - glucose_mg_dl
  - notes
- salvar em health_metrics
- usar profile_id do usuário autenticado
- exibir histórico recente dos últimos 10 registros

EXAMES
Tela /exames:
- protegida
- campos:
  - title
  - exam_type
  - description
  - file
- upload para bucket exams
- caminho:
profile_id/timestamp-filename
- salvar registro em exams

BANCO SUPABASE
Criar SQL com:
- extension uuid-ossp
- tabela profiles
- tabela professionals
- tabela professional_links
- tabela daily_checkins
- tabela health_metrics
- tabela exams
- RLS habilitado
- função is_profile_owner
- policies para profiles
- policies para daily_checkins
- policies para health_metrics
- policies para exams
- bucket storage exams

TABELAS
profiles:
id, user_id, full_name, birth_date, gender, phone, city, state, main_goal, created_at, updated_at

daily_checkins:
id, profile_id, checkin_date, mood_score, energy_score, anxiety_score, sleep_quality_score, pain_score, motivation_score, notes, created_at

health_metrics:
id, profile_id, metric_date, weight_kg, body_fat_percentage, systolic_pressure, diastolic_pressure, resting_heart_rate, glucose_mg_dl, waist_cm, notes, created_at

exams:
id, profile_id, exam_date, exam_type, title, description, file_url, shared_with_professionals, created_at

DOCKER
Criar:
Dockerfile usando node:22-alpine
docker-compose.yml expondo porta 3000
.dockerignore

TAILWIND
Usar Tailwind atual:
- @tailwindcss/postcss
- postcss.config.js com "@tailwindcss/postcss"
- app/globals.css com @import "tailwindcss";

ENTREGÁVEIS
- Código completo
- package.json
- .env.example
- Dockerfile
- docker-compose.yml
- supabase/schema.sql
- README com passo a passo

IMPORTANTE
O código gerado deve ser compatível com deploy em Vercel e execução local via Docker no Windows/VSCode.
```
