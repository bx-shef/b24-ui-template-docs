---
title: Документация Битрикс24 UI
description: Создайте базу знаний для команды на компонентах Битрикс24 UI и Nuxt Content.
---

::b24-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---
#top
:hero-background

#title
Создайте свою [базу знаний]{.text-primary}

#description
Соберите инструкции команды в одном месте. Битрикс24 UI отвечает за интерфейс, а Nuxt Content связывает статьи, поиск и оглавление. Посмотрите [пример кофейни](/guide/start).

#links
  :::b24-button
  ---
  to: /getting-started
  color: air-primary
  size: xl
  trailing-icon: i-bx24-outline-arrow-right-l
  ---
  Начать работу
  :::

  :::b24-button
  ---
  icon: i-bx24-social-github
  color: air-secondary
  b24ui:
    leadingIcon: size-5!
  size: xl
  to: https://github.com/bx-shef/b24-ui-template-docs
  target: _blank
  ---
  Взять шаблон
  :::

#default
  :::prose-pre
  ---
  code: |
    export default defineNuxtConfig({
      modules: [
        '@bxshefby/b24ui-nuxt',
        '@nuxt/content',
        '@nuxtjs/mcp-toolkit'
      ],

      css: ['~/main.css']
    })
  filename: nuxt.config.ts
  ---

  ```ts [nuxt.config.ts]
  export default defineNuxtConfig({
    modules: [
      '@bxshefby/b24ui-nuxt',
      '@nuxt/content',
      '@nuxtjs/mcp-toolkit'
    ],

    css: ['~/main.css']
  })
  ```
  :::
::

::b24-page-section{class="dark:bg-neutral-950"}
#title
Интерфейс на Битрикс24 UI

#links
  :::b24-button
  ---
  size: lg
  target: _blank
  to: https://b24-ui.bx-shef.by/
  trailingIcon: i-bx24-outline-arrow-right-l
  color: air-secondary
  ---
  Открыть библиотеку
  :::

#features
  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-palette
  ---
  #title
  Готовые компоненты

  #description
  Собирайте страницы из кнопок, карточек, меню и диалогов с общей темой и клавиатурной навигацией.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-text
  ---
  #title
  Типографика

  #description
  Заголовки, списки, таблицы и цитаты в Markdown оформляются автоматически.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-layers
  ---
  #title
  Интерактивные статьи

  #description
  Вставляйте в инструкции подсказки, вкладки, карточки и сворачиваемые ответы.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-search
  ---
  #title
  Полнотекстовый поиск

  #description
  Нажмите Ctrl+K или ⌘K, чтобы найти фразу в любом разделе документации.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-compass
  ---
  #title
  Навигация

  #description
  Разделы, оглавление и переходы между статьями строятся из содержимого коллекции.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-moon
  ---
  #title
  Светлая и тёмная темы

  #description
  Интерфейс учитывает настройки устройства и сохраняет выбранную тему.
  :::
::

::b24-page-section{class="dark:bg-neutral-950"}
#title
Возможности Nuxt Content

#links
  :::b24-button
  ---
  size: lg
  target: _blank
  to: https://content.nuxt.com/docs/getting-started/installation
  trailingIcon: i-bx24-outline-arrow-right-l
  color: air-secondary
  ---
  Документация Nuxt Content
  :::

#features
  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-file-type-markdown
  ---
  #title
  Markdown и MDC

  #description
  Пишите текст в Markdown и встраивайте компоненты Vue прямо в статью.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-file
  ---
  #title
  Адреса страниц

  #description
  Папки и файлы задают адрес статьи и её место в меню.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-developer-resources
  ---
  #title
  Подсветка кода

  #description
  Дополните инструкцию командами с подсветкой синтаксиса и кнопкой копирования.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-bx24-outline-database
  ---
  #title
  База статей

  #description
  Выбирайте записи из коллекции и фильтруйте их по названию, пути и описанию.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-lucide-file-code
  ---
  #title
  Метаданные страницы

  #description
  Задавайте название, описание и параметры навигации в начале файла.
  :::

  :::b24-page-feature
  ---
  as: li
  icon: i-lucide-git-branch
  ---
  #title
  История изменений

  #description
  Обсуждайте изменения регламента в PR и публикуйте принятую версию вместе с приложением.
  :::
::

::b24-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::b24-page-c-t-a
  ---
  links:
    - label: Перейти к началу
      to: '/getting-started'
      color: air-primary
      trailingIcon: i-bx24-outline-arrow-right-l
    - label: Открыть GitHub
      to: 'https://github.com/bx-shef/b24-ui-template-docs'
      target: _blank
      color: air-secondary
      icon: i-bx24-social-github
  title: Готовы собрать базу знаний?
  description: Возьмите этот шаблон, добавьте первый регламент и передайте ссылку коллегам.
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::
