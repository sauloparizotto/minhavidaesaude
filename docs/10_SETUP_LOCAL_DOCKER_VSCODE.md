# Setup Local — Docker + VSCode

## 1. Pasta oficial do projeto

```text
C:\dev\www\minhavidaesaude
```

## 2. Pasta oficial dos documentos

```text
C:\dev\www\minhavidaesaude\docs
```

## 3. Pré-requisitos

- Windows.
- VSCode.
- Docker Desktop.
- Docker Compose.
- Conta Supabase.

Não é obrigatório instalar Node.js localmente se for rodar tudo via Docker.

## 4. Arquivo `.env.local`

Na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=https://dtycyrajedxnssqiwscz.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua_chave_publishable
```

Nunca usar `service_role` no frontend.

## 5. Subir ambiente local

No terminal do VSCode:

```powershell
cd C:\dev\www\minhavidaesaude
docker compose up --build
```

## 6. Abrir aplicação

```text
http://localhost:3000
```

## 7. Parar aplicação

```powershell
docker compose down
```

## 8. Rebuild limpo

```powershell
docker compose down
docker compose build --no-cache
docker compose up
```

## 9. Problemas comuns

### Dockerfile vazio

Erro:

```text
the Dockerfile cannot be empty
```

Solução: preencher `Dockerfile`.

### Tailwind PostCSS

Erro:

```text
trying to use tailwindcss directly as a PostCSS plugin
```

Solução:

- instalar `@tailwindcss/postcss`;
- ajustar `postcss.config.js`;
- usar `@import "tailwindcss";`.

### Sem espaço em disco

Rodar:

```powershell
docker system prune -a -f
docker volume prune -f
docker system df
```

## 10. Teste básico

Após subir:

1. abrir home;
2. cadastrar;
3. confirmar e-mail;
4. login;
5. onboarding;
6. check-in;
7. saúde física;
8. exames.
