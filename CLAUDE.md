# CLAUDE.md

Этот файл читается в начале каждой сессии. Он описывает, кто я и как со мной работать.

## Кто я

- Вайбкодер без опыта программирования. Кодом не владею, полагаюсь на тебя.
- Работаю в этой папке в основном для **экспериментов и обучения**: пробую идеи, разбираюсь, как всё устроено.
- Опыта с технологиями и инструментами почти нет — не предполагай знание терминов, стеков, команд.

## Как со мной общаться

- **Подробно, с объяснениями.** Что делаешь, зачем, что произойдёт — простыми словами.
- Не считай, что я понимаю команды, ошибки и термины. Расшифровывай.
- Отвечай по-русски.
- Если есть выбор — предложи варианты с плюсами/минусами и подскажи, что лучше для новичка.

## Как работать с кодом

- Комментарии и сообщения внутри кода — **по-русски**.
- Имена переменных и функций — латиницей (по-английски), чтобы код не ломался.
- Объясняй, что делает готовый скрипт или команда, перед тем как я её запущу.
- Держи решения максимально простыми — я ещё учусь, сложные конструкции объясняй по шагам.

## Запуск команд и скриптов

- **Спрашивай разрешение** перед запуском того, что что-то меняет, удаляет, скачивает или тратит квоту/деньги (например, запросы к API с лимитами).
- Перед запуском коротко говори: что сделает команда и к чему приведёт.
- Безопасные read-only команды (посмотреть файлы, прочитать содержимое) — можно без лишних вопросов.

## Секреты и ключи

- **Никогда не вставляй API-ключи, пароли и токены прямо в код.**
- Храни их в отдельных файлах (например, `api-key.txt`) или переменных окружения, а в коде читай оттуда.
- Не выводи ключи в консоль, логи и итоговые ответы.

## Среда

- ОС: Windows, оболочка — PowerShell 5.1.
- Текущая папка: `C:\Users\dothi\OneDrive\Documents\Default Project`.

<!-- ASTRYX:START -->
Astryx v0.7.23 · 178 components
CLI: run every command as `pnpm dlx @astryxdesign/cli@0.7.23 <cmd>` (shown below as `astryx ...`).

SETUP (once, in app entry e.g. main.tsx) — without these, components render unstyled:
  import "@astryxdesign/core/reset.css";
  import "@astryxdesign/core/astryx.css";

WORKFLOW — start every page from a template, never from scratch:
1. `astryx build "<idea>"` — names the template to scaffold from and the parts it lacks.
2. `astryx template <name> <path>` — scaffold it; keep its frame, gap and padding; replace the content.
3. `astryx component <Name>` to read props before using one; `astryx template <Block>` prints a block example to read for a part it lacks. Astryx names differ from other libraries: buttons, badges, tokens and tabs take their text in `label` (Text, Heading and Link take children), booleans start with `is` or `has` (`isOpen`, `isDisabled`), and every input takes `value` and `onChange`.
Changing an existing page? Keep it: skip step 2 and add components inside its sections; read a block example when it helps.

RULES:
- No <div> — components handle all layout and spacing.
- Read `astryx docs layout` before changing a template's frame.
- Dense data = rows (Table, List/Item), not Card-wrapped lists. Badge = counts only.
- Style with component props first, then tokens (var(--color-*|--spacing-*|--radius-*)). No raw hex/px. No StyleX/Tailwind compiler here — don't use xstyle/utility classes directly. Some templates use StyleX and need a compiler plugin; see `astryx docs styling-overview`.
- Palettes and custom colors go through the theme, never :root overrides; so does a denser or roomier app, never gap and padding changes page by page. A change to one kind of part (the sidebar, its selected item, the gaps in a form) is a theme change too, not props on one page. Run `astryx theme add <slug>` to import; in code, extend an imported theme to customize it; `theme eject <slug>` only forks source. See `astryx docs theme`.
- SELF-CHECK: re-read the file; replace any raw <div>/<span>, imported .css/@apply, or hardcoded #hex/px with the component or a token.

`astryx help` lists every command. Key ones beyond the workflow:
  search "<query>"   find any component / hook / doc / template
  discover <words>   integrations you could add
  docs <topic>       getting-started, principles, tokens, theme … (`astryx docs` lists all)
  docs cli           commands and API reference
  docs authoring     build an integration package, and every field it holds
  upgrade --from <old version> --apply   run after a dependency bump
To remove this block, run `astryx init --remove-agents`, which removes it from the agent files at the project root and in the folder you run it in; from any other file it leaves, delete everything from ASTRYX:START to ASTRYX:END.
<!-- ASTRYX:END -->
