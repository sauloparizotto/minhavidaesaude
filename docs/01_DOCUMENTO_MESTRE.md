# Minha Vida e Saúde — Documento Mestre

## 1. Visão do produto

**Minha Vida e Saúde** é uma plataforma digital para centralizar informações de saúde física, saúde mental, hábitos, exames, prontuários pessoais, qualidade do sono, alimentação, atividades físicas, medicamentos, qualidade de vida e interação futura com profissionais de saúde.

O objetivo inicial é criar um MVP funcional para uso pessoal, validação real e posterior evolução para um produto SaaS comercial.

## 2. Proposta de valor

**Sua saúde inteira em um só lugar.**

A plataforma deve ajudar o usuário a:

- registrar como está se sentindo;
- acompanhar indicadores físicos;
- armazenar exames;
- organizar registros pessoais de saúde;
- acompanhar evolução;
- preparar a base para interação com médicos, nutricionistas, psicólogos, educadores físicos, personal trainers e outros profissionais.

## 3. Escopo atual do MVP

O MVP atual contempla:

- Landing page pública.
- Cadastro de usuário.
- Confirmação obrigatória de e-mail via Supabase Auth.
- Login.
- Logout.
- Onboarding do perfil.
- Dashboard inicial.
- Registro de check-in diário.
- Histórico recente de check-ins.
- Registro de saúde física.
- Histórico recente de saúde física.
- Upload e registro de exames.
- Integração com Supabase.
- Proteção de rotas internas via componente `AuthGuard`.
- Execução local via Docker e Docker Compose.

## 4. Stack técnica atual

- Frontend: Next.js.
- UI: React + TypeScript.
- CSS: Tailwind CSS.
- Backend/BaaS: Supabase.
- Banco: PostgreSQL.
- Autenticação: Supabase Auth.
- Storage: Supabase Storage.
- Ambiente local: Docker Desktop + Docker Compose.
- IDE: VSCode.
- Deploy recomendado: Vercel.
- Domínio planejado: `www.minhavidaesaude.com.br`.

## 5. Fluxo oficial de acesso

O fluxo oficial atual é:

```text
Landing Page
  ↓
Cadastro
  ↓
E-mail de confirmação enviado pelo Supabase
  ↓
Usuário confirma e-mail
  ↓
Login
  ↓
Se não possui profile: Onboarding
  ↓
Se possui profile: Dashboard
```

## 6. Regra oficial de autenticação

A aplicação deve manter a confirmação de e-mail habilitada no Supabase.

O usuário não deve acessar funcionalidades internas antes de:

1. criar conta;
2. confirmar e-mail;
3. fazer login.

## 7. Telas atuais

### Públicas

- `/`
- `/cadastro`
- `/login`

### Privadas

- `/onboarding`
- `/dashboard`
- `/checkin`
- `/saude-fisica`
- `/exames`

## 8. Módulos implementados

### Autenticação

- Cadastro com e-mail e senha.
- Confirmação de e-mail via Supabase.
- Login.
- Logout.
- Proteção de rotas internas.

### Perfil

- Onboarding básico com:
  - nome completo;
  - objetivo principal de saúde.

### Dashboard

Exibe:

- score do dia;
- humor;
- sono;
- energia;
- último check-in;
- última saúde física;
- ações rápidas;
- aviso de que o aplicativo não substitui consulta médica.

### Check-in diário

Permite registrar:

- humor;
- energia;
- ansiedade;
- qualidade do sono;
- dor;
- motivação;
- observações.

Também exibe histórico recente.

### Saúde física

Permite registrar:

- peso;
- pressão sistólica;
- pressão diastólica;
- frequência cardíaca de repouso;
- glicemia;
- observações.

Também exibe histórico recente.

### Exames

Permite registrar:

- título;
- tipo;
- descrição;
- arquivo PDF ou imagem.

O arquivo é salvo no bucket `exams` do Supabase Storage.

## 9. Módulos planejados para próxima evolução

- Saúde mental expandida.
- Sono dedicado.
- Alimentação.
- Atividades físicas.
- Medicamentos.
- Prontuário pessoal.
- Profissionais vinculados.
- Permissões por profissional.
- Mensagens.
- Tarefas e orientações.
- Agenda.
- Assinaturas.
- Área administrativa.
- IA para resumo de exames e insights.

## 10. Decisão de produto

O MVP deve ser simples, útil e validável. A prioridade é:

1. registrar dados;
2. consultar histórico;
3. proteger acesso;
4. publicar online;
5. validar uso real.

## 11. Próximo passo profissional

Preparar o MVP para produção:

- revisar rotas privadas;
- revisar RLS;
- validar Storage;
- criar checklist de deploy;
- configurar Vercel;
- configurar domínio;
- criar política de privacidade e termos;
- preparar beta com usuários reais.
