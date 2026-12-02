export default defineNuxtConfig({
  modules: ['@nuxt/content', '@bxshefby/b24ui-nuxt', '@nuxtjs/mcp-toolkit'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Документация Битрикс24 UI',
      meta: [
        {
          name: 'description',
          content: 'Шаблон документации с поиском, Markdown, примерами компонентов и MCP для базы знаний Битрикс24.'
        },
        { property: 'og:title', content: 'Документация Битрикс24 UI' },
        {
          property: 'og:description',
          content: 'Шаблон документации с поиском, Markdown, примерами компонентов и MCP для базы знаний Битрикс24.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'Битрикс24 UI' },
        { property: 'og:image', content: 'https://docs.templates.bx-shef.by/og.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Главная страница документации Битрикс24 UI' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      script: [
        {
          type: 'application/ld+json',
          textContent:
            '{"@context": "https://schema.org", "@type": "WebSite", "name": "Документация Битрикс24 UI", "url": "https://docs.templates.bx-shef.by/", "description": "Шаблон документации с поиском, Markdown, примерами компонентов и MCP для базы знаний Битрикс24.", "inLanguage": "ru"}'
        }
      ]
    }
  },
  css: ['~/main.css'],
  content: {
    experimental: { sqliteConnector: 'native' }
  },
  nitro: {
    experimental: { asyncContext: true },
    serverAssets: [{ baseName: 'guide', dir: './content/guide' }, { baseName: 'docs', dir: './content' }]
  },
  mcp: {
    name: 'Bitrix24 UI Docs Template'
  }
})
