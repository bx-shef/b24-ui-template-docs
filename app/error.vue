<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

useHead({
  htmlAttrs: {
    lang: 'ru'
  }
})

useSeoMeta({
  title: 'Страница не найдена',
  description: 'Проверьте адрес страницы или воспользуйтесь поиском.'
})

const { data: navigation } = await useAsyncData('navigation', () => queryCollectionNavigation('docs'))
const { data: files } = useLazyAsyncData('search', () => queryCollectionSearchSections('docs'), {
  server: false
})

provide('navigation', navigation)
</script>

<template>
  <B24App :locale="ru">
    <AppHeader />

    <B24Error :error="error" />

    <AppFooter />

    <ClientOnly>
      <LazyB24ContentSearch
        :files="files ?? []"
        placeholder="Найти в документации"
        :navigation="navigation ?? []"
      />
    </ClientOnly>
  </B24App>
</template>
