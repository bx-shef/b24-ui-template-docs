<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'
import { withoutTrailingSlash } from 'ufo'

definePageMeta({
  layout: 'docs'
})

const route = useRoute()
const { toc } = useAppConfig()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const routePath = computed(() => withoutTrailingSlash(route.path))

const { data: page } = await useAsyncData(routePath.value, () => queryCollection('docs').path(routePath.value).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Страница не найдена', fatal: true })
}

const { data: surround } = await useAsyncData(`${routePath.value}-surround`, () => {
  return queryCollectionItemSurroundings('docs', routePath.value, {
    fields: ['description']
  })
})

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

const headline = computed(() => findPageHeadline(navigation?.value, page.value?.path))

useSeoMeta({ ogType: 'article' })
defineOgImage('Docs', { title, description, headline: headline.value })
onMounted(() => trackAction('article_open'))

const links = computed(() => {
  const links = []
  if (toc?.bottom?.edit) {
    links.push({
      icon: 'i-bx24-outline-go-to-l',
      label: 'Редактировать статью',
      to: `${toc.bottom.edit}/${page?.value?.stem}.${page?.value?.extension}`,
      target: '_blank'
    })
  }

  links.push({
    icon: 'i-bx24-file-type-markdown',
    label: 'Открыть как Markdown',
    to: `/raw${routePath.value}.md`,
    target: '_blank'
  })

  return [...links, ...(toc?.bottom?.links || [])].filter(Boolean)
})
</script>

<template>
  <B24Page v-if="page">
    <B24PageHeader
      :title="page.title"
      :description="page.description"
      :headline="headline"
    >
      <template #links>
        <B24Button
          v-for="(link, index) in page.links"
          :key="index"
          v-bind="link"
        />

        <ArticleActions :path="routePath" />
      </template>
    </B24PageHeader>

    <B24PageBody class="docs-article">
      <ContentRenderer
        v-if="page"
        :value="page"
      />

      <B24Separator v-if="surround?.length" />

      <B24ContentSurround :surround="surround" />
    </B24PageBody>

    <template
      v-if="page?.body?.toc?.links?.length"
      #right
    >
      <B24ContentToc
        class="lg:pt-8"
        :title="toc?.title"
        :links="page.body?.toc?.links"
      >
        <template
          v-if="toc?.bottom"
          #bottom
        >
          <div
            class="hidden lg:block space-y-6"
            :class="{ 'mt-6!': page.body?.toc?.links?.length }"
          >
            <B24Separator
              v-if="page.body?.toc?.links?.length"
              type="dashed"
            />

            <B24PageLinks
              :title="toc.bottom.title"
              :links="links"
            />
          </div>
        </template>
      </B24ContentToc>
    </template>
  </B24Page>
</template>
