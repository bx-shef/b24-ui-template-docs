const highlightTheme = { light: 'github-light-high-contrast', default: 'github-light-high-contrast', dark: 'github-dark-high-contrast' }

export default defineNuxtConfig({
  modules: ['@nuxt/image', 'nuxt-og-image', '@nuxt/content', '@bxshefby/b24ui-nuxt', '@nuxtjs/mcp-toolkit', 'nuxt-llms', 'nuxt-agent-discovery'],
  icon: {
    clientBundle: { icons: ['lucide:file-code', 'lucide:git-branch'] },
    serverBundle: { collections: ['lucide', 'simple-icons'] }
  },
  ogImage: { zeroRuntime: true, defaults: { width: 1200, height: 630 }, fontSubsets: ['latin', 'cyrillic'] },
  site: { url: 'https://docs.templates.bx-shef.by', name: 'Документация Битрикс24 UI' },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Документация Битрикс24 UI',
      link: [
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' }
      ],
      meta: [
        { name: 'theme-color', content: '#ffffff', media: '(prefers-color-scheme: light)' },
        { name: 'theme-color', content: '#262626', media: '(prefers-color-scheme: dark)' },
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
  mdc: { highlight: { theme: highlightTheme } },
  content: {
    build: {
      markdown: {
        highlight: { theme: highlightTheme }
      }
    },
    experimental: { sqliteConnector: 'native' }
  },
  agentDiscovery: { siteUrl: 'https://docs.templates.bx-shef.by', siteName: 'Документация Битрикс24 UI' },
  llms: {
    domain: 'https://docs.templates.bx-shef.by', title: 'Документация Битрикс24 UI',
    description: 'Документация компонентов и регламентов для команды.',
    full: { title: 'Битрикс24 UI — все статьи', description: 'Полный текст документации и примеров.' },
    sections: [
      { title: 'Начало работы', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/getting-started%' }] },
      { title: 'Основы', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/essentials%' }] },
      { title: 'AI', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/ai%' }] },
      { title: 'Регламенты', contentCollection: 'docs', contentFilters: [{ field: 'path', operator: 'LIKE', value: '/guide%' }] }
    ]
  },
  nitro: {
    prerender: { routes: ['/'], crawlLinks: true, ignore: ['/template-build.json'] },
    experimental: { asyncContext: true },
    serverAssets: [{ baseName: 'guide', dir: './content/guide' }, { baseName: 'docs', dir: './content' }]
  },
  mcp: {
    name: 'Bitrix24 UI Docs Template'
  }
})
