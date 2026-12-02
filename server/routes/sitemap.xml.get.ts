import { queryCollection } from '@nuxt/content/server'

export default defineEventHandler(async (event) => {
  const pages = await queryCollection(event, 'docs').where('extension', '=', 'md').select('path').all()
  const paths = ['/', ...pages.map(page => page.path)]
  setResponseHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    paths.map(path => '<url><loc>https://docs.templates.bx-shef.by' + encodeURI(path).replaceAll('&', '&amp;') + '</loc></url>').join('\n') + '</urlset>'
})
