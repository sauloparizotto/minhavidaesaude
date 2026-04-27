# Requisitos Funcionais — MVP Atual

## RF001 — Landing page pública

A aplicação deve exibir uma página inicial pública em `/`.

### Regras

- Deve apresentar o nome Minha Vida e Saúde.
- Deve apresentar a frase "Sua saúde inteira em um só lugar."
- Deve conter botões para cadastro e login.
- Deve apresentar benefícios básicos.

## RF002 — Cadastro de usuário

A aplicação deve permitir cadastro em `/cadastro`.

### Regras

- Usuário informa e-mail.
- Usuário informa senha.
- O sistema usa Supabase Auth.
- O cadastro deve solicitar confirmação de e-mail.
- Após cadastro, o usuário deve receber mensagem orientando confirmar o e-mail.
- Após cadastro, o usuário não deve ser enviado diretamente ao onboarding.

## RF003 — Confirmação de e-mail

O sistema deve operar com confirmação de e-mail habilitada no Supabase.

### Regras

- O usuário deve confirmar o e-mail antes de usar o sistema.
- O link de confirmação deve redirecionar para `/login`.
- O sistema deve orientar o usuário a acessar o login após confirmar.

## RF004 — Login

A aplicação deve permitir login em `/login`.

### Regras

- Usuário informa e-mail.
- Usuário informa senha.
- O sistema autentica via Supabase.
- Em caso de erro, exibe mensagem clara.
- Após login bem-sucedido, redireciona para `/dashboard`.

## RF005 — Logout

A aplicação deve permitir logout no menu lateral.

### Regras

- O botão "Sair" deve encerrar a sessão Supabase.
- Após logout, o usuário deve ser redirecionado para `/login`.

## RF006 — Proteção de rotas privadas

A aplicação deve impedir acesso a telas internas sem sessão ativa.

### Regras

- Rotas internas usam `AuthGuard`.
- Usuário sem sessão deve ser redirecionado para `/login`.
- Durante verificação, exibir mensagem "Verificando acesso...".

## RF007 — Onboarding

A aplicação deve permitir completar o perfil em `/onboarding`.

### Campos atuais

- Nome completo.
- Objetivo principal de saúde.

### Regras

- Só usuários autenticados podem acessar.
- Os dados são salvos na tabela `profiles`.
- O campo `user_id` deve ser o ID do usuário autenticado.
- Após salvar, redirecionar para `/dashboard`.

## RF008 — Dashboard

A aplicação deve exibir dashboard em `/dashboard`.

### Regras

- Deve ser uma rota privada.
- Deve exibir cards:
  - score do dia;
  - humor;
  - sono;
  - energia.
- Deve exibir último check-in.
- Deve exibir última saúde física.
- Deve exibir ações rápidas.
- Deve exibir aviso de não substituição médica.

## RF009 — Score do dia

O dashboard deve calcular score simples com base no último check-in.

### Fórmula atual

```text
média de:
humor
energia
qualidade do sono
motivação
10 - ansiedade
10 - dor
```

## RF010 — Check-in diário

A aplicação deve permitir registrar check-in em `/checkin`.

### Campos

- humor;
- energia;
- ansiedade;
- qualidade do sono;
- dor;
- motivação;
- observações.

### Regras

- Cada valor numérico deve estar entre 0 e 10.
- Deve usar a tabela `daily_checkins`.
- Deve usar `profile_id` do usuário logado.
- Deve permitir apenas um check-in por data por perfil via `upsert`.
- Deve atualizar o histórico após salvar.

## RF011 — Histórico de check-ins

A tela `/checkin` deve listar os últimos registros.

### Regras

- Buscar registros por `profile_id`.
- Ordenar por `checkin_date` desc.
- Limitar a 10 registros.
- Exibir mensagem quando não houver dados.

## RF012 — Saúde física

A aplicação deve permitir registro em `/saude-fisica`.

### Campos

- peso;
- pressão sistólica;
- pressão diastólica;
- frequência cardíaca de repouso;
- glicemia;
- observações.

### Regras

- Deve gravar em `health_metrics`.
- Deve usar `profile_id` do usuário logado.
- Deve limpar formulário após salvar.
- Deve atualizar histórico após salvar.

## RF013 — Histórico de saúde física

A tela `/saude-fisica` deve listar últimos registros físicos.

### Regras

- Buscar registros por `profile_id`.
- Ordenar por `metric_date` desc.
- Limitar a 10 registros.
- Exibir peso, pressão, frequência cardíaca e glicemia.

## RF014 — Exames

A aplicação deve permitir upload de exames em `/exames`.

### Campos

- título;
- tipo de exame;
- descrição;
- arquivo.

### Regras

- Upload deve usar bucket `exams`.
- Caminho do arquivo deve usar `profile_id`.
- Registro deve ser salvo em `exams`.
- Deve armazenar `file_url` com o caminho do arquivo no Storage.

## RF015 — Aviso de saúde

A aplicação deve exibir aviso:

> Este aplicativo não substitui consulta médica, diagnóstico ou tratamento profissional. Use as informações como apoio ao acompanhamento da sua saúde.
