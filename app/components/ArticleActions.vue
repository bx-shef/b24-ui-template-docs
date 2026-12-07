<script setup lang="ts">
const props = defineProps<{ path: string }>()
const rawPath = computed(() => '/raw' + props.path + '.md')
const sourceUrl = computed(() => 'https://docs.templates.bx-shef.by' + rawPath.value)
const assistantPrompt = computed(() =>
  encodeURIComponent('Прочитай инструкцию ' + sourceUrl.value + ' для обсуждения регламента.')
)
const status = ref('')
const manualText = ref('')
watch(
  () => props.path,
  () => {
    status.value = ''
    manualText.value = ''
  }
)
async function copy(kind: 'page' | 'link') {
  status.value = ''
  manualText.value = ''
  let value = sourceUrl.value
  if (kind === 'page') {
    try {
      value = await $fetch<string>(rawPath.value, { responseType: 'text' })
    } catch {
      status.value = 'Не удалось загрузить статью. Попробуйте ещё раз.'
      return
    }
  }
  try {
    await navigator.clipboard.writeText(value)
    status.value = kind === 'page' ? 'Статья скопирована.' : 'Ссылка скопирована.'
  } catch {
    manualText.value = value
    status.value = 'Выделите и скопируйте текст ниже.'
  }
}
const actions = computed(() => [
  { label: 'Скопировать ссылку на Markdown', actionIcon: 'i-bx24-outline-link', onSelect: () => copy('link') },
  {
    label: 'Исходный Markdown',
    actionIcon: 'i-bx24-file-type-markdown',
    to: rawPath.value,
    target: '_blank',
    onSelect: () => trackAction('article_source_open')
  },
  {
    label: 'Открыть в ChatGPT',
    actionIcon: 'i-simple-icons-openai',
    to: 'https://chatgpt.com/?hints=search&q=' + assistantPrompt.value,
    target: '_blank'
  },
  { label: 'Открыть в Claude', actionIcon: 'i-simple-icons-anthropic', to: 'https://claude.ai/new?q=' + assistantPrompt.value, target: '_blank' }
])
</script>
<template>
  <div class="grid gap-2">
    <B24FieldGroup>
      <B24Button label="Скопировать статью" :icon="status === 'Статья скопирована.' ? 'i-bx24-outline-multichoice-on' : 'i-bx24-outline-copy'" color="air-secondary" @click="copy('page')" />
      <B24DropdownMenu :items="actions">
        <B24Button aria-label="Другие действия со статьёй" color="air-secondary" icon="i-bx24-outline-chevron-down-l" />
        <template #item-leading="{ item }">
          <B24Icon :name="item.actionIcon" class="size-4 shrink-0" aria-hidden="true" />
        </template>
      </B24DropdownMenu>
    </B24FieldGroup>
    <p v-if="status" role="status"><B24Icon v-if="status === 'Ссылка скопирована.'" name="i-bx24-outline-circle-check" aria-hidden="true" /> {{ status }}</p>
    <textarea
      v-if="manualText"
      :value="manualText"
      aria-label="Текст для копирования"
      readonly
      @focus="($event.target as HTMLTextAreaElement).select()"
    />
  </div>
</template>
