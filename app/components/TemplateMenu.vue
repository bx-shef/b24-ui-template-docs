<script setup lang="ts">
import type { DropdownMenuItem } from '@bxshefby/b24ui-nuxt'

const items: DropdownMenuItem[] = ['starter', 'landing', 'docs', 'saas', 'dashboard', 'chat', 'editor', 'calendar', 'starter-vue', 'dashboard-vue', 'chat-vue'].map(name => ({
  label: name === 'docs' ? 'Документация' : name,
  to: 'https://' + name + '.templates.bx-shef.by/'
}))
</script>

<template>
  <B24DropdownMenu
    v-slot="{ open }"
    :modal="false"
    :items="items"
    :content="{ align: 'start' }"
    :b24ui="{ content: 'min-w-fit' }"
    size="xs"
  >
    <B24Button
      aria-label="Docs — Документация — выбрать шаблон"
      color="air-secondary"
      trailing-icon="i-bx24-outline-chevron-down-l"
      size="xs"
      class="font-semibold rounded-full whitespace-nowrap"
      :class="[open && 'bg-primary/15']"
      :b24ui="{
        trailingIcon: ['transition-transform duration-200', open ? 'rotate-180' : undefined].filter(Boolean).join(' ')
      }"
    >
      <span class="max-[420px]:hidden">Документация</span>
      <span class="min-[420px]:hidden">Docs</span>
    </B24Button>
  </B24DropdownMenu>
</template>
