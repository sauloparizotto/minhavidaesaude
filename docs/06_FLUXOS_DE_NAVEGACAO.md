# Fluxos de Navegação

## Fluxo público

```text
/
├── /cadastro
└── /login
```

## Fluxo oficial de cadastro

```text
/cadastro
  ↓
Supabase envia confirmação
  ↓
Usuário confirma e-mail
  ↓
/login
  ↓
/dashboard
```

## Fluxo de usuário sem perfil

```text
/login
  ↓
/dashboard
  ↓
se operações exigirem profile e não existir:
orientar onboarding
```

Observação: uma melhoria futura é redirecionar automaticamente para `/onboarding` quando profile não existir.

## Fluxo interno protegido

```text
/dashboard
├── /checkin
├── /saude-fisica
└── /exames
```

## Logout

```text
Menu lateral
  ↓
Sair
  ↓
Supabase signOut
  ↓
/login
```

## Rotas protegidas

As rotas abaixo devem exigir sessão:

```text
/onboarding
/dashboard
/checkin
/saude-fisica
/exames
```

## Comportamento esperado sem sessão

```text
Usuário acessa /dashboard direto
  ↓
AuthGuard verifica sessão
  ↓
se não existe sessão
  ↓
redireciona para /login
```
