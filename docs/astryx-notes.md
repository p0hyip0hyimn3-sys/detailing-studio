# Astryx: выжимка для нашего проекта

Версия: CLI 0.7.23 / Core 0.7.23. Сырые справки — в `docs/raw/`.

## 1. Как устроен проект на Astryx

- Пакеты: `@astryxdesign/core` (компоненты), `@astryxdesign/theme-neutral` (тема), `@astryxdesign/build` (Vite-плагин Astryx), `@stylexjs/stylex` + `@stylexjs/unplugin` (стили StyleX).
- В `vite.config.ts` подключается `astryxStylex()` из `@astryxdesign/build/vite`.
- В проект Astryx «прописывается» командой `astryx init` (дописывает блок настроек в `CLAUDE.md`).
- Тема выбирается командой `astryx theme add neutral` — она кладёт готовый модуль `astryx-themes`, его импортируем в `App`.
- Приложение оборачивается один раз:
  ```tsx
  import {Theme} from '@astryxdesign/core/theme';
  import {themes, defaultThemeSlug} from './astryx-themes';

  <Theme theme={themes[defaultThemeSlug]}><App /></Theme>
  ```
- **Меняем оформление только в теме**, не в разметке страниц. Своя тема = `defineTheme({...})`, затем `astryx theme build <файл>`.
- После правки темы: `astryx doctor` (проверка, что настройки применились) и глазами посмотреть в тёмном и светлом режиме.

## 2. Жёсткие правила вёрстки

- Страницу начинаем с шаблона (`astryx template <name> <path>`), потом заменяем содержимое, сохраняя сетку и отступы.
- Не верстаем голыми `<div>`: `VStack`, `HStack`, `Grid`, `Stack`, `Card`.
- Не пишем `style={{...}}` — только токены темы.
- Цвета берём из семантических токенов (`--color-background-body`, `--color-text-primary`, `--color-accent`…), а не «просто hex».
- Тёмный режим — это кортеж `[светлый, тёмный]`:
  ```tsx
  '--color-accent': ['#0064E0', '#2694FE'],
  ```

## 3. Палитра под бриф

Бриф: фон `#000000`, текст `#FFFFFF`, акцент `#4690FF`.

Стандартные значения темы и что меняем:

| Токен | По умолчанию (тёмный) | Наше значение |
|---|---|---|
| `--color-background-body` | `#111112` | `#000000` |
| `--color-background-surface` | `#1F1F22` | `#0C0C0C` |
| `--color-background-card` | `#1F1F22` | `#0C0C0C` |
| `--color-background-popover` | `#28292C` | `#141414` |
| `--color-text-primary` | `#DFE2E5` | `#FFFFFF` |
| `--color-text-secondary` | `#B0B5BB` | `#A1A1AA` |
| `--color-accent` | `#0171E3` | `#4690FF` |
| `--color-text-accent` | `#3E9EFB` | `#4690FF` |
| `--color-icon-accent` | `#2694FE` | `#4690FF` |
| `--color-on-accent` | `#FFFFFF` | `#FFFFFF` |
| `--color-border` | `#F2F4F619` | оставить (полупрозрачная рамка) |
| `--color-error` | `#F5394F` | оставить |
| `--color-success` | `#0D8626` | оставить |

Акцент выбираем **в тёмной роли** (`#4690FF`), светлую половину кортежа подберём, когда понадобится светлый режим (можно `#1E5FD0`).

Проверка контраста: `#FFFFFF` на `#000000` — 21:1; `#4690FF` на `#000` — ~6.4:1 (годится для текста и кнопок); `#0C0C0C` подложки отличимы от чистого чёрного только рамкой/тенью — поэтому у карточек обязательно видимая граница.

Отступы: шкала `--spacing-*` (4/8/16/24/32/48/64) совпадает с `design-system/detailing-studio/MASTER.md`, ничего переопределять не нужно. Плотность по брифу — обычная (4/10), на мобильном поднимаем внутренние отступы карточек до 16–20 px и высоту кнопок до 44 px.

## 4. Компоненты, которые берём

Импорт — по подпути: `import {Button} from '@astryxdesign/core/Button';`

Каркас и навигация:
- `AppShell`, `Layout` / `LayoutHeader` / `LayoutContent` / `LayoutFooter` — общий каркас страницы.
- `MobileNav`, `BottomSheet` — мобильное меню снизу (стеклянная навигация из брифа).
- `Card`, `VStack`, `HStack`, `Grid`, `Stack` — сетка и блоки.

Запись:
- `Calendar` — день в календаре, `mode: 'single' | 'range'`, `min`/`max`, `dateConstraints`, `weekStartsOn` (для нас `'mon'`).
- `TimeInput`, `DateTimeInput` — выбор времени.
- `Selector` — выбор услуги / бокса.
- `TextInput`, `Field` — имя, телефон, комментарий.
- `SegmentedControl` — переключатели (день/неделя, режимы).
- `Button` (`label`, `variant: primary|secondary|ghost|destructive`, `size`, `isLoading`), `ButtonGroup`.

Показ контента:
- `Table` — список записей в кабинете.
- `Skeleton` — заглушки при загрузке.
- `Toast` — уведомления «запись создана / отменена».
- `Lightbox`, `Carousel` — галерея работ (полноэкранный просмотр, листание).

Дизайн-рекомендации CLI (`astryx build`):
- ближайший шаблон — `library` (сетка карточек с поиском и категориями),
- альтернативы — `centered-hero` (симметричный hero на одном широком фото 16:9) и `detail-page` (детальная карточка записи в две колонки — пригодится для «Моя запись»).
- Примеры блоков: `GridGalleryExample`, `LightboxGallery`, `AspectRatioImageGallery`.
- Шаблон `library` требует `@heroicons/react`; у нас уже Phosphor Icons — иконки заменим.

## 5. Порядок команд при старте проекта

Проект уже создан (0.1.0). Что было выполнено:

```powershell
pnpm create vite . --template react-ts
pnpm install
astryx init
astryx theme add neutral
astryx theme template            # справочник по defineTheme (потом удалить)
astryx theme build src/themes/studio/studioTheme.ts
astryx theme add studio
astryx theme use studio
astryx doctor
```

### Грабли, на которые уже наступили

- `pnpm 12` блокирует установочные скрипты: нужен `allowBuilds` в `pnpm-workspace.yaml` (в `package.json` поле `"pnpm"` больше не читается).
- `pnpm create vite <путь>` на Windows склеивает путь — запускать из нужной папки с `.`.
- Vite 8 держит блокировку preview-сервера: второй `pnpm preview` падает с `vite:command-lock`, пока жив первый процесс.
- `theme add` подключает **генератор**, а не цвета: чтобы получить `#000` и `#4690FF`, нужна своя тема с `extends: neutralTheme` и `tokens`.
- `Theme` сам страницу не красит — `body` остаётся прозрачным. Фон даёт `AppShell`; без него чёрный виден только за счёт `color-scheme`, и это ломается.
- `AppShell` — корень страницы, а `Layout` — тоже корневой каркас: вкладывать один в другой не нужно, иначе получаются два контейнера с отступами. Остановились на `AppShell` + `VStack`, а шаблонные `Layout`/`LayoutContent` из страниц убрали.
- Сгенерированные `src/themes/**/*.d.ts` дают warning `triple-slash-reference` в oxlint → папка в `ignorePatterns`.
- Шаблоны Astryx приходят с `@heroicons/react`; у нас Phosphor — иконки заменяем руками.


## 6. Что учесть в нашем случае

- Astryx beta: если компонент ведёт себя странно, смотрим `astryx component <Name> --detail full` (там CSS-переменные и data-атрибуты для переопределения в теме).
- Локализация дат: `Calendar` берёт календарную систему из `InternationalizationProvider`; по умолчанию — григорианский, нам подходит, `weekStartsOn: 'mon'` ставим явно.
- Таймзона — не про Astryx: считаем слоты через `date-fns-tz`, а в `Calendar`/`TimeInput` передаём уже готовые строки.
