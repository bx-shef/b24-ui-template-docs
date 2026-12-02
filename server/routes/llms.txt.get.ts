import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const pages = await queryCollection(event, 'docs').where('extension', '=', 'md').select('path', 'title', 'description').all()
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return ['# Документация Битрикс24 UI', '', '[Полный текст](https://docs.templates.bx-shef.by/llms-full.txt)', '',
    ...pages.map(page => `- [${page.title}](https://docs.templates.bx-shef.by/raw${page.path}.md) — ${page.description}`)].join('\n')
})
