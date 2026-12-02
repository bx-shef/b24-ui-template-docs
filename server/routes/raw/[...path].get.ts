export default defineEventHandler(async (event) => {
  const rawPath = getRouterParam(event, 'path') || ''
  if (!rawPath.endsWith('.md')) throw createError({ statusCode: 404 })
  const article = await readArticle(event, '/' + rawPath.slice(0, -3))
  if (!article) throw createError({ statusCode: 404 })
  setResponseHeader(event, 'Content-Type', 'text/markdown; charset=utf-8')
  return article.markdown
})
