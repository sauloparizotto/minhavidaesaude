# Casos de Uso — MVP Atual

## UC001 — Criar conta

### Ator
Visitante.

### Pré-condição
Visitante está na página `/cadastro`.

### Fluxo principal

1. Visitante informa e-mail.
2. Visitante informa senha.
3. Sistema envia dados ao Supabase Auth.
4. Supabase cria usuário pendente de confirmação.
5. Sistema exibe mensagem para confirmar e-mail.

### Pós-condição
Usuário criado, mas só poderá usar após confirmação.

## UC002 — Confirmar e-mail

### Ator
Usuário cadastrado.

### Fluxo principal

1. Usuário abre e-mail de confirmação.
2. Clica no link.
3. Supabase confirma a conta.
4. Usuário é direcionado para login.

### Pós-condição
Usuário pode autenticar.

## UC003 — Login

### Ator
Usuário confirmado.

### Fluxo principal

1. Usuário acessa `/login`.
2. Informa e-mail e senha.
3. Sistema autentica via Supabase.
4. Sistema redireciona para `/dashboard`.

### Fluxo alternativo
Se credenciais inválidas, exibir mensagem de erro.

## UC004 — Logout

### Ator
Usuário autenticado.

### Fluxo principal

1. Usuário clica em "Sair".
2. Sistema chama `supabase.auth.signOut()`.
3. Sistema redireciona para `/login`.

## UC005 — Completar onboarding

### Ator
Usuário autenticado.

### Fluxo principal

1. Usuário acessa `/onboarding`.
2. Informa nome completo.
3. Informa objetivo de saúde.
4. Sistema salva em `profiles`.
5. Sistema redireciona para `/dashboard`.

### Fluxo alternativo
Se não houver sessão, redirecionar para `/login`.

## UC006 — Registrar check-in

### Ator
Usuário autenticado com perfil.

### Fluxo principal

1. Usuário acessa `/checkin`.
2. Informa scores de 0 a 10.
3. Informa observações opcionais.
4. Sistema localiza `profile_id`.
5. Sistema salva em `daily_checkins`.
6. Sistema atualiza histórico.

### Fluxo alternativo
Se profile não existir, exibe "Perfil não encontrado. Complete o onboarding."

## UC007 — Consultar histórico de check-ins

### Ator
Usuário autenticado com perfil.

### Fluxo principal

1. Usuário acessa `/checkin`.
2. Sistema localiza `profile_id`.
3. Sistema busca últimos 10 registros.
4. Sistema exibe tabela de histórico.

## UC008 — Registrar saúde física

### Ator
Usuário autenticado com perfil.

### Fluxo principal

1. Usuário acessa `/saude-fisica`.
2. Informa peso, pressão, FC, glicemia e observações.
3. Sistema localiza `profile_id`.
4. Sistema salva em `health_metrics`.
5. Sistema limpa formulário.
6. Sistema atualiza histórico.

## UC009 — Consultar histórico de saúde física

### Ator
Usuário autenticado com perfil.

### Fluxo principal

1. Usuário acessa `/saude-fisica`.
2. Sistema busca últimos 10 registros de `health_metrics`.
3. Sistema exibe tabela.

## UC010 — Enviar exame

### Ator
Usuário autenticado com perfil.

### Fluxo principal

1. Usuário acessa `/exames`.
2. Informa título, tipo e descrição.
3. Seleciona arquivo.
4. Sistema envia arquivo para bucket `exams`.
5. Sistema salva registro em tabela `exams`.

## UC011 — Acessar dashboard

### Ator
Usuário autenticado.

### Fluxo principal

1. Usuário acessa `/dashboard`.
2. Sistema localiza perfil.
3. Sistema busca último check-in.
4. Sistema busca última saúde física.
5. Sistema calcula score.
6. Sistema exibe cards.
