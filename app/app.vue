<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
useColorMode()
const route = useRoute()
const canonical = computed(() => `https://docs.templates.bx-shef.by${route.path.replace(/\/$/, '') || '/'}`)
useHead(() => ({ link: [{ rel: 'canonical', href: canonical.value }] }))
useSeoMeta({ ogUrl: () => canonical.value })
const { open: searchOpen } = useContentSearch()
watch(searchOpen, value => { if (value) trackAction('docs_search') })
const { seo } = useAppConfig()

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false
})

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico' }
  ],
  htmlAttrs: {
    lang: 'ru'
  }
})

useSeoMeta({
  titleTemplate: `%s - ${seo?.siteName}`,
  ogSiteName: seo?.siteName,
  twitterCard: 'summary_large_image'
})

provide('navigation', navigation)
</script>

<template>
  <B24App :locale="ru">
    <NuxtLoadingIndicator />

    <AppHeader />

    <B24Main>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </B24Main>

    <AppFooter />

    <ClientOnly>
      <LazyB24ContentSearch
        class="docs-search"
        :files="files ?? []"
        placeholder="Найти в документации"
        :navigation="navigation ?? []"
      />
    </ClientOnly>
  </B24App>
</template>
