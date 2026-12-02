import { queryCollection } from '@nuxt/content/server'
import type { H3Event } from 'h3'

export async function readArticle(event: H3Event, path: string) {
  const page = await queryCollection(event, 'docs').path(path).first()
  if (!page || page.extension !== 'md') return
  const source = await useStorage('assets:docs').getItemRaw<string>(page.stem + '.md')
  if (!source) return
  return { title: page.title, description: page.description, path: page.path, markdown: source.toString() }
}
