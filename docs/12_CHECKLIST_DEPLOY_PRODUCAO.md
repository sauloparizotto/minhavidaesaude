# Checklist de Deploy em Produção

## 1. Antes do deploy

- [ ] Código local funcionando.
- [ ] Docker local validado.
- [ ] Supabase configurado.
- [ ] `schema.sql` executado.
- [ ] Confirmação de e-mail habilitada.
- [ ] Rotas privadas protegidas.
- [ ] Documentação atualizada.

## 2. GitHub

- [ ] Criar repositório `minha-vida-e-saude`.
- [ ] Garantir `.env.local` no `.gitignore`.
- [ ] Subir código sem segredos.
- [ ] Commit inicial feito.

## 3. Vercel

- [ ] Criar projeto na Vercel.
- [ ] Importar repositório GitHub.
- [ ] Framework detectado como Next.js.
- [ ] Configurar variáveis:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

- [ ] Executar deploy.

## 4. Pós-deploy

- [ ] Abrir URL `.vercel.app`.
- [ ] Testar cadastro.
- [ ] Confirmar e-mail.
- [ ] Testar login.
- [ ] Testar onboarding.
- [ ] Testar dashboard.
- [ ] Testar check-in.
- [ ] Testar saúde física.
- [ ] Testar exames.
- [ ] Testar logout.

## 5. Domínio

- [ ] Adicionar `www.minhavidaesaude.com.br` na Vercel.
- [ ] Configurar DNS no provedor.
- [ ] Confirmar HTTPS.
- [ ] Testar domínio final.

## 6. Antes de divulgar

- [ ] Política de privacidade publicada.
- [ ] Termos de uso publicados.
- [ ] Aviso de não substituição médica visível.
- [ ] Dados reais testados com cuidado.
- [ ] Backup/recuperação revisados.
