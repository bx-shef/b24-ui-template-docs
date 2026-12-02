<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')
const route = useRoute()
const items = computed(() => (navigation?.value ?? []).map(group => ({
  label: group.title,
  type: 'trigger' as const,
  defaultOpen: route.path === group.path || route.path.startsWith(group.path + '/'),
  children: group.children?.map(child => ({ label: child.title, to: child.path, exact: true }))
})))
</script>
<template>
  <B24NavigationMenu :items="items" orientation="vertical" aria-label="Разделы документации" />
</template>
