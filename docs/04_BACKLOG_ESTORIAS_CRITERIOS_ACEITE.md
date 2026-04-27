# Backlog — Estórias de Usuário e Critérios de Aceite

## Epic 1 — Acesso e Autenticação

### US001 — Criar conta

**Como** visitante  
**Quero** criar uma conta com e-mail e senha  
**Para** iniciar meu uso da plataforma.

#### Critérios de aceite

- Deve permitir informar e-mail válido.
- Deve permitir informar senha.
- Deve validar senha mínima.
- Deve usar Supabase Auth.
- Deve enviar e-mail de confirmação.
- Deve exibir mensagem orientando o usuário a confirmar o e-mail.
- Não deve redirecionar diretamente para onboarding após cadastro.

### US002 — Confirmar e-mail

**Como** novo usuário  
**Quero** confirmar meu e-mail  
**Para** ativar minha conta.

#### Critérios de aceite

- Supabase deve enviar e-mail de confirmação.
- Link de confirmação deve ativar o usuário.
- Após confirmação, usuário deve conseguir fazer login.
- Redirecionamento esperado: `/login`.

### US003 — Fazer login

**Como** usuário confirmado  
**Quero** entrar com e-mail e senha  
**Para** acessar minha área pessoal.

#### Critérios de aceite

- Login deve autenticar via Supabase.
- Em erro, exibir mensagem clara.
- Após sucesso, redirecionar para `/dashboard`.

### US004 — Fazer logout

**Como** usuário autenticado  
**Quero** sair da minha conta  
**Para** encerrar minha sessão com segurança.

#### Critérios de aceite

- Deve haver botão "Sair" no menu lateral.
- Deve executar `supabase.auth.signOut()`.
- Deve redirecionar para `/login`.
- Após logout, rotas internas devem redirecionar para login.

### US005 — Bloquear rotas privadas

**Como** usuário não autenticado  
**Quero** ser impedido de acessar áreas internas  
**Para** proteger meus dados.

#### Critérios de aceite

- `/dashboard` deve exigir login.
- `/checkin` deve exigir login.
- `/saude-fisica` deve exigir login.
- `/exames` deve exigir login.
- `/onboarding` deve exigir login.
- Usuário sem sessão deve ser redirecionado para `/login`.

## Epic 2 — Perfil

### US006 — Completar onboarding

**Como** usuário autenticado  
**Quero** preencher meu perfil inicial  
**Para** personalizar a experiência.

#### Critérios de aceite

- Deve pedir nome completo.
- Deve pedir objetivo principal de saúde.
- Deve salvar na tabela `profiles`.
- Deve associar o registro ao `auth.users.id`.
- Após salvar, deve redirecionar para `/dashboard`.

## Epic 3 — Dashboard

### US007 — Visualizar dashboard

**Como** usuário autenticado  
**Quero** acessar um painel inicial  
**Para** ver um resumo da minha saúde.

#### Critérios de aceite

- Deve exibir score do dia.
- Deve exibir humor.
- Deve exibir sono.
- Deve exibir energia.
- Deve exibir último check-in.
- Deve exibir última saúde física.
- Deve exibir ações rápidas.

### US008 — Calcular score do dia

**Como** usuário  
**Quero** ver um score simples  
**Para** acompanhar meu bem-estar geral.

#### Critérios de aceite

- Deve usar o último check-in.
- Deve calcular média dos indicadores definidos.
- Deve exibir `--` quando não houver check-in.

## Epic 4 — Check-in Diário

### US009 — Registrar check-in

**Como** usuário autenticado  
**Quero** registrar como estou hoje  
**Para** acompanhar meu bem-estar.

#### Critérios de aceite

- Campos numéricos de 0 a 10.
- Campo observações opcional.
- Deve salvar em `daily_checkins`.
- Deve usar `profile_id`.
- Deve permitir um registro por dia com `upsert`.

### US010 — Visualizar histórico de check-ins

**Como** usuário autenticado  
**Quero** consultar meus check-ins recentes  
**Para** acompanhar evolução.

#### Critérios de aceite

- Deve listar últimos 10 registros.
- Deve ordenar por data decrescente.
- Deve exibir mensagem quando vazio.
- Deve atualizar após salvar.

## Epic 5 — Saúde Física

### US011 — Registrar saúde física

**Como** usuário autenticado  
**Quero** registrar indicadores físicos  
**Para** acompanhar minha saúde.

#### Critérios de aceite

- Deve permitir peso.
- Deve permitir pressão sistólica e diastólica.
- Deve permitir frequência cardíaca.
- Deve permitir glicemia.
- Deve permitir observações.
- Deve salvar em `health_metrics`.

### US012 — Visualizar histórico de saúde física

**Como** usuário autenticado  
**Quero** consultar meus registros físicos recentes  
**Para** acompanhar evolução.

#### Critérios de aceite

- Deve listar últimos 10 registros.
- Deve ordenar por data decrescente.
- Deve exibir peso, pressão, FC e glicemia.
- Deve atualizar após salvar.

## Epic 6 — Exames

### US013 — Registrar exame

**Como** usuário autenticado  
**Quero** enviar exames e documentos  
**Para** centralizar meu histórico.

#### Critérios de aceite

- Deve permitir título.
- Deve permitir tipo.
- Deve permitir descrição.
- Deve permitir upload de arquivo.
- Deve salvar arquivo no bucket `exams`.
- Deve salvar registro em `exams`.

## Epic 7 — Próximas entregas

### US014 — Saúde mental expandida

**Como** usuário  
**Quero** registrar saúde mental de forma mais completa  
**Para** entender padrões emocionais.

### US015 — Sono

**Como** usuário  
**Quero** registrar horas e qualidade do sono  
**Para** acompanhar impacto no bem-estar.

### US016 — Alimentação

**Como** usuário  
**Quero** registrar refeições e água  
**Para** acompanhar meus hábitos.

### US017 — Atividades físicas

**Como** usuário  
**Quero** registrar atividades físicas  
**Para** medir consistência.

### US018 — Profissionais vinculados

**Como** usuário  
**Quero** vincular profissionais de saúde  
**Para** compartilhar informações com controle.

### US019 — Permissões por profissional

**Como** usuário  
**Quero** escolher o que cada profissional pode ver  
**Para** preservar minha privacidade.

### US020 — Agenda

**Como** usuário  
**Quero** registrar consultas e compromissos  
**Para** organizar meu cuidado.

### US021 — Mensagens

**Como** usuário  
**Quero** trocar mensagens com profissionais  
**Para** receber acompanhamento.
