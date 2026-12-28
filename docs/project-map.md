# Карта проекта Docs

Последняя сверка — 2026-12-28.

## Основной сценарий

Сайт документации с поиском и MCP. Нажмите «Начать работу», откройте «Установка», затем Ctrl+K или ⌘K. Введите «накладной» и перейдите к найденной статье. Заголовок и оглавление должны соответствовать статье. Для проверки MCP на /mcp вызовите list-pages и get-page для найденного пути.

[Оригинал Nuxt UI для сравнения](https://github.com/nuxt-ui-templates/docs/tree/e77cb1f6b84dea880ea0d1d54b3b456f8e0920dc) · [Публичное демо](https://docs.templates.bx-shef.by/) · [Браузерная проверка](../tests/browser.cjs)

## Архитектура и зависимости

Nuxt. [Маршруты](../app/pages/) и [компоненты](../app/components/) отвечают за интерфейс. [Материалы страниц](../content/). [Серверные обработчики](../server/). [Статические файлы](../public/).

Используются `@bxshefby/b24ui-nuxt@3.2.0` и `@bxshefby/icons-json@0.7.2`. [Команды и зависимости](../package.json) · [Зафиксированные версии](../package-lock.json)

## Запуск и проверка

Потребуются Node.js 24 и npm. Для основного сценария не нужны внешние ключи.

В корне проекта выполните `npm ci`, затем `npm run dev`. Откройте адрес из терминала. Повторите основной сценарий при ширине 390 и 1440 px в обеих темах, проверьте фокус при работе с клавиатурой.

Остановите сервер разработки. Перед PR выполните проверки по порядку.

```sh
npm run lint
npm run typecheck
npm run build
```

Для просмотра сборки используйте `npm run preview`. Настройка браузера и запуск тестов описаны в [CI](../.github/workflows/verify.yml).

## Работа с репозиторием и выкладка

Создайте ветку от актуальной `main`. Следуйте [правилам проекта](../AGENTS.md), приложите результаты проверки к PR. После ревью и успешного CI изменения попадают в `main`.

[Template images](https://github.com/bx-shef/b24-ui/actions/workflows/template-images.yml) собирает демо из `main` по [каталогу](https://github.com/bx-shef/b24-ui/blob/main/docs/content/templates.yml). Сборка заменяет [локальную заготовку](../template-build.json). В [манифесте стенда](https://docs.templates.bx-shef.by/template-build.json) сравните `sourceSha` с [последним коммитом](https://github.com/bx-shef/b24-ui-template-docs/commits/main/). Поле `runId` указывает на запуск сборки в b24-ui. При расхождении проверьте [порядок выкладки](https://github.com/bx-shef/b24-ui/blob/main/deploy/templates/README.md). Обновлять SHA вручную не требуется.

## Открытые задачи

[Текущие задачи шаблона](https://github.com/bx-shef/b24-ui-template-docs/issues?q=is%3Aissue+is%3Aopen) · [Открытые задачи библиотеки](https://github.com/bx-shef/b24-ui/issues?q=is%3Aissue+is%3Aopen)
