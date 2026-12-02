import { queryCollection } from '@nuxt/content/server'
export default defineEventHandler(async (event) => {
  const pages = await queryCollection(event, 'docs').where('extension', '=', 'md').select('stem', 'path', 'title').all()
  const storage = useStorage('assets:docs')
  const articles = await Promise.all(pages.map(async page => {
    const text = await storage.getItemRaw<string>(page.stem + '.md')
    return '# ' + page.title + '\n\n' + (text?.toString() ?? '')
  }))
  setResponseHeader(event, 'content-type', 'text/plain; charset=utf-8')
  return articles.join('\n\n')
})
