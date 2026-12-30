[Карта проекта](docs/project-map.md)

# Docs · Bitrix24 UI

[![Поддерживается деплой в Битрикс24 Вайбкод](https://img.shields.io/badge/%D0%91%D0%B8%D1%82%D1%80%D0%B8%D0%BA%D1%8124-%D0%92%D0%B0%D0%B9%D0%B1%D0%BA%D0%BE%D0%B4-147D93)](docs/VIBECODE.md#github-actions)

Шаблон базы знаний на Nuxt Content и Bitrix24 UI для команд, которые ведут документацию и рабочие инструкции в Markdown. На примере кофейни можно проверить навигацию, поиск по статьям и доступ к материалам через MCP.

[![Docs — готовый шаблон приложения](screenshots/readme-cover.webp)](https://docs.templates.bx-shef.by/)

![Nuxt](https://img.shields.io/badge/Nuxt-TypeScript-4B3CD0) ![Node.js](https://img.shields.io/badge/Node.js-24-4B3CD0) [![MIT](https://img.shields.io/badge/license-MIT-4B3CD0)](LICENSE)

[Открыть демо](https://docs.templates.bx-shef.by/) · [Мобильный экран](screenshots/mobile.png) · [Архитектура, MCP, Skills и промпт для адаптации](AGENTS.md) · [Исходный шаблон](https://github.com/nuxt-ui-templates/docs/tree/e77cb1f6b84dea880ea0d1d54b3b456f8e0920dc)

```sh
git clone --branch main https://github.com/bx-shef/b24-ui-template-docs.git
cd b24-ui-template-docs
npm ci
npm run dev
```

Для запуска шаблона обязательных переменных окружения нет. Инструменты документации приложения доступны по маршруту `/mcp`.

Шаблон базы знаний на Nuxt Content. Главная, страницы статей, поиск, оглавление, ссылки на соседние материалы и действия с Markdown перенесены из Nuxt UI Docs. Русские статьи показывают настройку сайта и оформление инструкций. В разделе «Регламенты кофейни» команда может пройти от открытия смены до передачи кассы.

[Открыть демо](https://docs.templates.bx-shef.by/) · [Исходный шаблон Nuxt UI](https://github.com/nuxt-ui-templates/docs/tree/e77cb1f6b84dea880ea0d1d54b3b456f8e0920dc)

![Главная страница документации](screenshots/desktop.png)

## Что попробовать

1. Нажмите «Начать работу». Откройте «Установка» в меню, перейдите к разделу оглавления и скопируйте текст статьи.
2. Откройте поиск с помощью Ctrl+K или ⌘K. Введите «накладной» и перейдите прямо к найденному разделу регламента.
3. В статье «Компоненты статьи» раскройте ответ и переключите вкладку. Соседние статьи доступны под текстом.
4. Подключите MCP-клиент к `/mcp` и вызовите `list-pages`, затем `get-page` с путём статьи. Список Markdown-файлов доступен в `/llms.txt`, весь справочник — в `/llms-full.txt`.

## Локальный запуск

Установите Node.js 24. В этой ветке используйте команды:

```sh
npm ci
npm run dev
```

Перед публикацией:

```sh
npm run lint
npm run typecheck
npm run build
node .output/server/index.mjs
```

## Публикация

Docker-пайплайн берёт исходники из проверенной ветки `main`, запускает Nuxt и задаёт номер GitHub Actions в `/template-build.json`. Откройте «О шаблоне» в подвале для перехода к сборке, семейству и настройкам анонимной статистики. В самостоятельном проекте GA4 и Метрика включаются через идентификаторы в метаданных сборки и согласие посетителя.

Дерево коллекции, включая активную ветвь, выводит B24ContentNavigation из Bitrix24 UI 2.20.0. Публикацию Markdown и списка ресурсов обслуживают nuxt-agent-discovery и nuxt-llms.

[Мобильный экран](screenshots/mobile.png) · [Каталог шаблонов](https://b24-ui.bx-shef.by/templates/) · [Библиотека](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Иконки](https://b24-icons.bx-shef.by/)

## Развёртывание

### Битрикс24 Вайбкод

1. [Настройте доступ к серверу](docs/VIBECODE.md#github-actions) один раз.
2. В GitHub откройте **Actions → Вайбкод → Run workflow** и выберите `main`.
3. После успешного запуска откройте приложение в кабинете Вайбкода.
