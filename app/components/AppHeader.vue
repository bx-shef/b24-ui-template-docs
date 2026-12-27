<script setup lang="ts">
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
const { header } = useAppConfig()
</script>

<template>
  <B24Header
    v-model:open="open"
    :b24ui="{
      center: 'flex-1',
      container: 'max-sm:px-2 max-sm:gap-1',
      header: 'max-sm:px-2 max-sm:gap-1',
      left: 'max-sm:gap-1',
      right: 'max-sm:gap-0'
    }"
    :to="header?.to || '/'"
  >
    <B24ContentSearchButton
      v-if="header?.search"
      label="Поиск по статьям"
      :collapsed="false"
      class="w-full"
    />

    <template #left>
      <NuxtLink
        :to="header?.to || '/'"
        class="focus-visible:outline-3 outline-primary/25 rounded-md p-1 -ms-1"
      >
        <B24ColorModeImage
          v-if="header.logo.light || header.logo.dark"
          :light="header.logo.light || header.logo.dark"
          :dark="header.logo.dark || header.logo.light"
          :alt="header.logo.alt"
          class="h-6 w-auto"
        />
        <span v-else class="font-bold tracking-tight whitespace-nowrap">
          <span class="hidden sm:inline">{{ header.title }}</span>
          <span class="sm:hidden">{{ header.shortTitle || header.title }}</span>
        </span>
      </NuxtLink>

      <TemplateMenu />
    </template>

    <template #right>
      <B24ContentSearchButton
        v-if="header?.search"
        label="Поиск по статьям"
        class="lg:hidden"
      />

      <B24ColorModeButton v-if="header?.colorMode" />

      <template v-if="header?.links">
        <B24Button
          v-for="(link, index) of header.links"
          :key="index"
          v-bind="link"
          color="air-tertiary-no-accent"
        />
      </template>
    </template>

    <template #body>
      <DocsNavigation />
    </template>
  </B24Header>
</template>
