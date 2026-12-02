<script setup lang="ts">
import { B24PageHero, B24PageSection, B24PageCTA, B24PageFeature, B24Button } from '#components'

const components = {
  'b24-page-hero': B24PageHero,
  'b24-page-section': B24PageSection,
  'b24-page-c-t-a': B24PageCTA,
  'b24-page-feature': B24PageFeature,
  'b24-button': B24Button,
  a: 'prose-a'
}
const { data: page } = await useAsyncData('index', () => queryCollection('landing').path('/').first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Страница не найдена', fatal: true })
}

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImage: 'https://docs.templates.bx-shef.by/og.png'
})
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
    :prose="false"
    :components="components"
  />
</template>
