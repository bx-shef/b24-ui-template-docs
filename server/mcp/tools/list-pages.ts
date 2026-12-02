import { defineMcpTool } from '@nuxtjs/mcp-toolkit/server'
import { queryCollection } from '@nuxt/content/server'
import { useEvent } from 'nitropack/runtime'

export default defineMcpTool({
  title: 'Список статей',
  description: 'Возвращает адреса, названия и описания всех статей. Используйте полученный путь в get-page.',
  annotations: { readOnlyHint: true },
  handler: () => queryCollection(useEvent(), 'docs').where('extension', '=', 'md').select('path', 'title', 'description').all()
})
