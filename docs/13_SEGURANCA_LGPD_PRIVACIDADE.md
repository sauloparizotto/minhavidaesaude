# Segurança, LGPD e Privacidade

## 1. Natureza dos dados

A aplicação lida com dados sensíveis, incluindo:

- saúde física;
- saúde mental futura;
- exames;
- hábitos;
- registros pessoais;
- possíveis interações com profissionais.

No Brasil, dados de saúde são considerados dados pessoais sensíveis pela LGPD.

## 2. Decisões atuais de segurança

- Autenticação via Supabase Auth.
- Confirmação obrigatória de e-mail.
- RLS habilitado nas tabelas principais.
- Rotas internas protegidas no frontend via `AuthGuard`.
- Uso de chave pública/publishable no frontend.
- Não uso de `service_role` no frontend.

## 3. Pontos que ainda precisam evoluir

Antes de uso comercial, implementar/revisar:

- middleware de autenticação server-side;
- políticas completas de Storage;
- logs de auditoria;
- exportação de dados;
- exclusão de conta;
- consentimento explícito;
- controle de permissões por profissional;
- política de privacidade;
- termos de uso;
- registro de aceite dos termos.

## 4. Aviso obrigatório

A aplicação deve manter aviso visível:

> Este aplicativo não substitui consulta médica, diagnóstico ou tratamento profissional. Use as informações como apoio ao acompanhamento da sua saúde.

## 5. Princípios LGPD aplicáveis

- Finalidade.
- Adequação.
- Necessidade.
- Livre acesso.
- Qualidade dos dados.
- Transparência.
- Segurança.
- Prevenção.
- Responsabilização.

## 6. Recomendação antes de comercializar

Consultar advogado especializado em:

- LGPD;
- healthtech;
- termos de uso;
- privacidade;
- responsabilidade médica;
- prontuário eletrônico.

## 7. Responsabilidade do produto

O produto não deve:

- diagnosticar;
- prescrever;
- substituir médico;
- prometer cura;
- gerar recomendações clínicas sem validação profissional.

## 8. Próximos controles necessários

- Termo de consentimento.
- Consentimento para compartilhar com profissional.
- Revogação de consentimento.
- Auditoria de acesso.
- Histórico de quem acessou o quê.
- Criptografia adicional em campos sensíveis, se necessário.
