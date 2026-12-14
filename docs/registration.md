# Регистрация: что нужно завести и что откуда скопировать

Пошагово, по порядку. Пароли и ключи в чат не присылайте — они попадут в файл `.env.local`
(он уже исключён из git через `.gitignore`).

Порядок такой: **GitHub → Supabase → Vercel**. GitHub первый, потому что через него
проще всего зайти в Vercel и потом подключить авто-деплой.

---

## 1. GitHub (5 минут)

Зачем: вход в Vercel одной кнопкой + хранение кода + авто-деплой при каждом `git push`.

1. Откройте https://github.com/signup
2. Введите почту → пароль → имя пользователя (латиницей, например `vibestudio`).
3. Подтвердите почту кодом из письма.
4. Пропустите вопросы про команду/тариф — они необязательные.

**Что сказать мне, когда готово:** имя пользователя GitHub (например `vibestudio`).
Пароль не нужен.

---

## 2. Supabase (10 минут)

Зачем: база данных, вход владельца, хранение фото, серверные функции.

1. Откройте https://supabase.com/dashboard
2. **Sign in with GitHub** (или почтой — как удобнее).
3. Нажмите **New project**:
   - **Name:** `detailing-studio`
   - **Database Password:** нажмите **Generate a password** и **сразу сохраните** —
     покажется один раз. Это пароль базы, не аккаунта.
   - **Region:** ближайший к вам (для России обычно `Frankfurt (eu-central-1)`).
   - **Plan:** Free.
4. Подождите 1–2 минуты, пока проект создаётся (статус `Setting up project`).

### Что скопировать

Слева **Project Settings** (шестерёнка) → **API** → блок **Project API keys**:

| Что нужно | Где взять | Куда уйдёт |
|---|---|---|
| **Project URL** | Project Settings → API → Project URL | `VITE_SUPABASE_URL` |
| **anon / public** key | Project Settings → API → `anon` `public` | `VITE_SUPABASE_ANON_KEY` |
| **service_role** key | Project Settings → API → `service_role` `secret` (кнопка Reveal) | `SUPABASE_SERVICE_ROLE_KEY` |

Ещё пригодится **Project Reference** (он же в адресе проекта:
`https://supabase.com/dashboard/project/<ссылка>`) — для `supabase link`.

### Куда положить

Откройте (или создайте) файл `C:\Users\dothi\OneDrive\Desktop\детейлинг\.env.local`
и заполните по образцу `.env.example`:

```
VITE_SUPABASE_URL=https://abcdefghijklm.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOi...
SUPABASE_PROJECT_REF=abcdefghijklm
SUPABASE_DB_PASSWORD=ваш-пароль-базы
VITE_DATA_SOURCE=mock
```

Пока `VITE_DATA_SOURCE=mock` — приложение работает на демо-данных, база не нужна.

**Что сказать мне:** «Supabase готов» и Project Reference. Сам файл `.env.local`
я прочитаю.

---

## 3. Vercel (5 минут)

Зачем: публикация сайта и ссылка для владельца студии.

1. Откройте https://vercel.com/signup
2. **Continue with GitHub** → **Authorize Vercel**.
3. Тариф **Hobby** (бесплатный), имя команды можно оставить по умолчанию.

### Привязка к терминалу

Потом, когда дойдём до деплоя, я запущу `vercel login` — Vercel покажет в браузере
кнопку **Approve**. Нажимаете её, и терминал получает доступ.

**Что сказать мне:** «Vercel готов».

---

## 4. MCP-серверы (необязательно, но удобно)

MCP — это способ дать мне прямой доступ к Supabase и Vercel. Без них я работаю через
терминал (`supabase`, `vercel`), результат тот же, просто чуть медленнее.

Если хотите включить:

1. https://mcp.supabase.com/mcp → войти тем же аккаунтом → **Authorize**.
2. https://mcp.vercel.com → **Authorize**.
3. Скажите мне — я допишу серверы в конфиг и попрошу перезапустить Mozg.

---

## 5. Фото для демо-студии

Готово: 6 кадров лежат в `public/photos/` (hero, 4 работы, студия). Скачаны из
Openverse (CC0 / StockSnap) и Wikimedia Commons, обрезаны и сжаты в WebP.

Источники на будущее, если понадобится заменить:

- https://openverse.org/search/image?q=car+detailing&license=cc0
- https://unsplash.com/s/photos/car-detailing
- https://www.pexels.com/search/car%20detailing/

Что искать: тёмный бокс, машина в пене, полировка с машинкой, отражение кузова,
тонировка стёкол. Тёмные кадры лучше ложатся на чёрный фон.

---

## Итоговый чек-лист (состояние на 13.12.2026)

- [x] GitHub: аккаунт `p0hyip0hyimn3-sys`, почта подтверждена
- [x] GitHub: репозиторий `detailing-studio` создан, `main` запушен
- [x] Supabase: проект `detailing` (ref `rgkukhbhrlkqrvophnmu`, eu-west-1), статус `ACTIVE_HEALTHY`
- [x] Supabase: пароль базы задан, URL + `anon` + `service_role` в `.env.local`, живые запросы проходят
- [x] Supabase CLI: `supabase login` (PAT `mozg-cli`) и `supabase link` выполнены
- [x] Vercel: аккаунт через GitHub, телефон подтверждён
- [x] Vercel: проект `detailing-studio`, прод https://detailing-studio-theta.vercel.app
- [x] Vercel ↔ GitHub: App установлен, `vercel git connect` → Connected (автодеплой при `git push`)
- [x] Фото: 6 WebP в `public/photos/`
- [ ] (по желанию) MCP Supabase и Vercel авторизованы

### Где что лежит

| Что | Значение |
|---|---|
| GitHub | `github.com/p0hyip0hyimn3-sys/detailing-studio` |
| Supabase ref | `rgkukhbhrlkqrvophnmu` |
| Прод-адрес | `https://detailing-studio-theta.vercel.app` |
| Секреты | `.env.local` (в git не попадает) |

Пароли и токены в этом файле не хранятся специально.
