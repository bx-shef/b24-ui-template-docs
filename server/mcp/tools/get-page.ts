import { defineMcpTool } from '@nuxtjs/mcp-toolkit/server'
import { useEvent } from 'nitropack/runtime'
import { z } from 'zod'
import { readArticle } from '../../utils/docs-markdown'

export default defineMcpTool({
  title: 'Прочитать статью',
  description: 'Возвращает полный Markdown по пути из list-pages. Для старых интеграций поддерживается slug регламента кофейни.',
  annotations: { readOnlyHint: true },
  inputSchema: {
    path: z.string().optional().describe('Например, /getting-started/installation'),
    slug: z.string().regex(/^[a-z0-9-]+$/).optional()
  },
  async handler({ path, slug }) {
    const article = await readArticle(useEvent(), path || '/guide/' + slug)
    if (!article) return { isError: true, content: [{ type: 'text' as const, text: 'Статья не найдена' }] }
    return { content: [{ type: 'text' as const, text: JSON.stringify(article) }] }
  }
})
