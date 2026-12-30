[Карта проекта](docs/project-map.md)

# Docs · Bitrix24 UI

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

## Деплой в Битрикс24 Вайбкод

Для шаблона `docs` используйте профиль `catalog`. Добавьте его в корневой `vibecode.json`, сохранив другие профили, и закоммитьте файл. GitHub Action читает конфигурацию из HEAD.

```json
{
  "catalog": {
    "runtime": "node24",
    "directory": ".output",
    "start": "node server/index.mjs",
    "healthPath": "/"
  }
}
```

На Linux с Node.js 24 выполните `npm ci` и `npm run build`. В корень архива попадает содержимое `.output`. Из корня архива сервер запускается командой `node server/index.mjs` на порту 3000.

[Скопируйте workflow из Starter](https://github.com/bx-shef/b24-ui-template-starter/blob/343b5c5d4dae949ec00beeef75dd35ca901beb8b/docs/VIBECODE.md#пример-workflow-для-каталога). Сначала проверьте упаковку с выключенным `deploy`. Для отправки в приватное приложение Galaxy укажите VIBE_SERVER_ID и передайте VIBE_API_KEY и полный VIBE_ENV_JSON только защищённому шагу публикации. При обновлении укажите версию снимка в `base`.

После публикации проверьте `/`. Откройте главную, введите «Проверка молока» в поиске и перейдите к статье из результатов.

[Быстрый старт](https://vibecode.bitrix24.tech/docs/quickstart) · [Deploy API](https://vibecode.bitrix24.tech/docs/infra/deploy/deploy) · [Секреты приложения](https://vibecode.bitrix24.tech/docs/applications/app-secrets)
