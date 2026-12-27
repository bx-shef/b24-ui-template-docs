<script setup lang="ts">
import { ru } from '@bxshefby/b24ui-nuxt/locale'
import type { NuxtError } from '#app'

useColorMode()
const props = defineProps<{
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

    <B24Error
      :error="props.error.statusCode === 404 ? {
        statusCode: 404,
        statusMessage: 'Страница не найдена',
        message: 'Проверьте адрес страницы или воспользуйтесь поиском.'
      } : props.error"
      :clear="{ label: 'На главную', to: '/' }"
    />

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
