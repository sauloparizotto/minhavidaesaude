# Checklist de Testes — MVP

## 1. Ambiente

- [ ] Docker Desktop aberto.
- [ ] `docker compose up --build` executado.
- [ ] Aplicação abre em `http://localhost:3000`.
- [ ] `.env.local` configurado.
- [ ] Supabase acessível.

## 2. Supabase

- [ ] `schema.sql` executado.
- [ ] Tabela `profiles` existe.
- [ ] Tabela `daily_checkins` existe.
- [ ] Tabela `health_metrics` existe.
- [ ] Tabela `exams` existe.
- [ ] Bucket `exams` existe.
- [ ] RLS habilitado.

## 3. Cadastro

- [ ] `/cadastro` abre.
- [ ] Cadastro com e-mail e senha funciona.
- [ ] Mensagem pede confirmação por e-mail.
- [ ] Usuário aparece em Supabase Auth.
- [ ] E-mail de confirmação é recebido.
- [ ] Link confirma a conta.

## 4. Login

- [ ] `/login` abre.
- [ ] Login funciona após confirmação.
- [ ] Erro aparece com senha inválida.

## 5. Rotas privadas

Em aba anônima:

- [ ] `/dashboard` redireciona para login.
- [ ] `/checkin` redireciona para login.
- [ ] `/saude-fisica` redireciona para login.
- [ ] `/exames` redireciona para login.
- [ ] `/onboarding` redireciona para login.

## 6. Onboarding

- [ ] Usuário logado acessa `/onboarding`.
- [ ] Salva nome completo.
- [ ] Salva objetivo.
- [ ] Registro aparece em `profiles`.
- [ ] Redireciona para dashboard.

## 7. Dashboard

- [ ] Dashboard abre.
- [ ] Cards aparecem.
- [ ] Sem dados mostra `--`.
- [ ] Com check-in mostra score.
- [ ] Último check-in aparece.
- [ ] Última saúde física aparece.

## 8. Check-in

- [ ] `/checkin` abre logado.
- [ ] Sliders funcionam.
- [ ] Salvar check-in funciona.
- [ ] Registro aparece em `daily_checkins`.
- [ ] Histórico aparece na tela.
- [ ] Segundo registro no mesmo dia atualiza via upsert.

## 9. Saúde física

- [ ] `/saude-fisica` abre logado.
- [ ] Salvar peso funciona.
- [ ] Salvar pressão funciona.
- [ ] Salvar glicemia funciona.
- [ ] Registro aparece em `health_metrics`.
- [ ] Histórico aparece na tela.

## 10. Exames

- [ ] `/exames` abre logado.
- [ ] Upload de arquivo funciona.
- [ ] Registro aparece em `exams`.
- [ ] Arquivo aparece no Storage.

## 11. Logout

- [ ] Botão Sair aparece.
- [ ] Ao clicar, sessão encerra.
- [ ] Redireciona para login.
- [ ] Rotas internas passam a bloquear.
