# PLAN — подготовка и разработка

Рабочий план. `BRIEF.md` — что нужно, этот файл — как делаем и на каком мы шаге.
Статусы: `[ ]` не начато, `[~]` в работе, `[x]` готово и проверено.

## 0. Подготовка среды (готово)

- [x] Node.js 26.15.0 LTS
- [x] Git 2.56.1
- [x] Python 3.13.17 (нужен скриптам skill'а)
- [x] `npm` 11.21.3, `pnpm` 12.29.0
- [x] `ExecutionPolicy` для пользователя → `RemoteSigned`
- [x] PATH поправлен: `%PNPM_HOME%` развёрнут в обычный путь
- [x] `@astryxdesign/cli` 0.7.23, `ui-ux-pro-max-cli` 2.15.0
- [x] `supabase` 3.6.0, `vercel` 69.1.0
- [x] Playwright: Chromium + WebKit (+ winldd)
- [x] skill `ui-ux-pro-max` → `~/.agents/skills/ui-ux-pro-max`
- [x] skill `astryx` (компьютерный) → `~/.agents/skills/astryx`
- [x] Оба skill'а видны `mozg debug skill`

## 1. Каркас документации и репозитория

- [x] `BRIEF.md` — требования заказчика + уточнения
- [x] `PLAN.md` — этот файл
- [x] `git init` + `.gitignore`
- [x] первый коммит (локальный git-пользователь `p0hyip0hyimn3-sys`)
- [x] репозиторий GitHub: `p0hyip0hyimn3-sys/detailing-studio`, `main` запушен
- [ ] строка-ссылка на `BRIEF.md` в `CLAUDE.md`

## 1a. Аккаунты и деплой (готово)

- [x] GitHub-аккаунт `p0hyip0hyimn3-sys`, PAT `mozg-push` (repo, workflow) — в credential store
- [x] Supabase: проект `detailing`, ref `rgkukhbhrlkqrvophnmu`, eu-west-1, Postgres 17, `ACTIVE_HEALTHY`
- [x] Supabase: URL, `anon`, `service_role` в `.env.local`; пароль БД задан и проверен
- [x] `supabase login` + `supabase link` (PAT `mozg-cli`); `migration list --remote` работает
- [x] Vercel: аккаунт `p0hyip0hyimn3-sys` (Hobby), CLI авторизован
- [x] Vercel-проект `detailing-studio`, прод: https://detailing-studio-theta.vercel.app
- [x] автодеплой: Vercel GitHub App установлен, `vercel git connect` → Connected

## 2. Astryx: изучение до первой страницы

- [x] `astryx build` / `template --list` / `component --list`
- [x] `astryx docs layout`, `astryx docs tokens`
- [x] вывод в `docs/astryx-notes.md`: компоненты и токены, которые берём
- [ ] проверить `astryx docs use-a-theme` и `author-a-theme` перед своей темой

## 3. Дизайн-система

- [x] `uipro ... --design-system --persist` → `design-system/detailing-studio/MASTER.md`
- [x] палитра приведена к брифу: `#000` фон, `#fff` текст, `#4690FF` акцент (см. `docs/astryx-notes.md`, раздел 3)
- [ ] контраст и размеры касания проверены по pre-delivery checklist

## 4. Скелет приложения

- [x] Vite 8 + React 19 + TS 5.9 + Router 8 + TanStack Query + Zod 4
- [x] Astryx: `core`, `theme-neutral`, `stylex`, `unplugin`, `build`
- [x] Phosphor Icons, date-fns + date-fns-tz, liquid-gl, `vite-plugin-pwa`
- [x] Vitest, Playwright, `pnpm` как менеджер пакетов
- [x] `astryx init`, `astryx doctor` — 0 ошибок
- [x] своя тема `src/themes/studio/` → чёрный фон, `#4690FF`, собрана и подключена
- [x] `vite.config.ts` с `astryxStylex()`, стили `reset.css` + `astryx.css`
- [x] роутер, TanStack Query, `AppShell`, главная из шаблона `centered-hero`, 404
- [x] главная читает `tenant.json` и показывает `hero.webp` (без инлайн-стилей)
- [x] демо-фото: 6 WebP в `public/photos/`
- [x] `pnpm build` / `typecheck` / `lint` — чисто
- [ ] PWA-манифест и service worker (`vite-plugin-pwa`)
- [ ] Vitest + Playwright: конфиги и первый тест

## 5. Данные (моки → Supabase)

- [ ] Zod-схемы: студия, услуги, боксы, график, выходные, записи, оплаты, фото, инфокарточки
- [ ] переключатель источника данных (`mock` ↔ `supabase`)
- [ ] расчёт слотов: график, выходные, боксы, длительность, буфер подготовки, таймзона
- [ ] многодневный заезд занимает весь интервал
- [ ] идемпотентность (`request_id`)

## 6. Клиентские экраны `/s/<slug>/`

- [ ] главная: hero с фото и стеклянной кнопкой «Записаться»
- [ ] услуги с ценами, работы, адрес, график
- [ ] «Запись в студию»: услуга → дата → время → контакты → подтверждение
- [ ] занятое время помечено
- [ ] «Моя запись»: детали и отмена по правилам студии
- [ ] нижняя стеклянная навигация, `padding-bottom`, появление секций
- [ ] `prefers-reduced-motion`

## 7. Кабинет владельца

- [ ] вход по почте и паролю
- [ ] день/неделя, метрики: заезды, завершено, получено денег
- [ ] ручная запись, перенос, отмена, статусы «принята»/«готова»
- [ ] оплата и возврат
- [ ] правка услуг, цен, длительности, боксов, часов, выходных, контактов, логотипа, hero, трёх карточек
- [ ] фото работ: добавить карточку / заменить фото / изменить подпись

## 8. Студии без правки кода

- [ ] `tenants/<slug>/tenant.json` + `photos/`
- [ ] `tenant:new`, `tenant:check`, `tenant:publish`, `tenant:verify`
- [ ] свой манифест и иконка на студию, `start_url /s/<slug>/`
- [ ] draft = образец + `noindex`

## 9. Проверки

- [ ] Vitest: слоты, буфер, многодневный заезд, таймзона, Zod, повторное нажатие, гонка записей
- [ ] Playwright: 390×844 и десктоп — запись, отмена, вход владельца, изоляция студий, установка PWA

## 10. Supabase (после ключей)

- [ ] миграции: таблицы, RLS, `EXCLUDE USING gist`, Storage-политики
- [ ] функция `get_availability(...)` и атомарная запись
- [ ] `supabase db push`, переключение источника данных

## 11. Vercel

- [ ] `vercel deploy`, SPA-rewrites, env в настройках проекта
- [ ] рабочая ссылка + инструкция + список проверенного

## Решения, зафиксированные до старта

| Вопрос | Решение |
|---|---|
| AI-помощник | не делаем |
| shadcn | не используем, только Astryx |
| Данные студий | демо, реальные позже |
| Код | в корне папки проекта |
| Skill'ы | глобально, `~/.agents/skills/` |
| Supabase/Vercel MCP | подключаем после регистрации аккаунтов |

## Открытые вопросы (не блокируют старт)

- Реальные данные первой студии — от заказчика, позже.
- Имя студии для демо — придумаю сам, легко меняется в `tenants/`.
