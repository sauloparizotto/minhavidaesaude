# Modelo de Dados Supabase — MVP Atual

## 1. Tabelas usadas pelo código atual

O código atual usa diretamente:

- `profiles`
- `daily_checkins`
- `health_metrics`
- `exams`

Também existem tabelas planejadas no schema:

- `professionals`
- `professional_links`

## 2. Tabela `profiles`

Representa o perfil do usuário.

### Campos principais

```text
id uuid
user_id uuid
full_name text
birth_date date
gender text
phone text
city text
state text
main_goal text
created_at timestamptz
updated_at timestamptz
```

### Uso no código

- `onboarding` faz `upsert`.
- demais telas buscam `profiles.id` por `user_id`.

## 3. Tabela `daily_checkins`

Registra check-in diário.

### Campos

```text
id uuid
profile_id uuid
checkin_date date
mood_score int
energy_score int
anxiety_score int
sleep_quality_score int
pain_score int
motivation_score int
notes text
created_at timestamptz
```

### Regras

- `profile_id + checkin_date` deve ser único.
- Valores entre 0 e 10.

## 4. Tabela `health_metrics`

Registra indicadores físicos.

### Campos

```text
id uuid
profile_id uuid
metric_date date
weight_kg numeric
body_fat_percentage numeric
systolic_pressure int
diastolic_pressure int
resting_heart_rate int
glucose_mg_dl int
waist_cm numeric
notes text
created_at timestamptz
```

## 5. Tabela `exams`

Registra exames e documentos.

### Campos

```text
id uuid
profile_id uuid
exam_date date
exam_type text
title text
description text
file_url text
shared_with_professionals boolean
created_at timestamptz
```

## 6. Storage

### Bucket

```text
exams
```

### Uso atual

O código envia arquivos para:

```text
exams/{profile_id}/{timestamp}-{filename}
```

## 7. Segurança RLS

As tabelas abaixo devem estar com RLS habilitado:

```text
profiles
professionals
professional_links
daily_checkins
health_metrics
exams
```

## 8. Função auxiliar

```sql
public.is_profile_owner(p_profile_id uuid)
```

Usada para validar se o usuário autenticado é dono do profile.

## 9. Políticas esperadas

### `profiles`

- usuário lê o próprio profile;
- usuário insere o próprio profile;
- usuário atualiza o próprio profile.

### `daily_checkins`

- usuário gerencia seus próprios check-ins.

### `health_metrics`

- usuário gerencia suas próprias métricas.

### `exams`

- usuário gerencia seus próprios exames.

## 10. Próxima evolução do banco

Criar ou completar:

- políticas de Storage para bucket `exams`;
- `mental_health_entries`;
- `sleep_entries`;
- `food_entries`;
- `physical_activities`;
- `medications`;
- `medical_records`;
- `appointments`;
- `messages`;
- `tasks`;
- `plans`;
- `subscriptions`;
- `audit_logs`.
