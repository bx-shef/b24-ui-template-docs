<script setup lang="ts">
const props = defineProps<{ slug: string }>()
const rawPath = computed(() => '/api/raw/' + encodeURIComponent(props.slug))
const sourceUrl = computed(() => 'https://docs.templates.bx-shef.by' + rawPath.value)
const assistantPrompt = computed(() =>
  encodeURIComponent('Прочитай инструкцию ' + sourceUrl.value + ' для обсуждения регламента.')
)
const status = ref('')
const manualText = ref('')
watch(
  () => props.slug,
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
  { label: 'Скопировать ссылку на Markdown', onSelect: () => copy('link') },
  {
    label: 'Исходный Markdown',
    to: rawPath.value,
    target: '_blank',
    onSelect: () => trackAction('article_source_open')
  },
  {
    label: 'Открыть в ChatGPT',
    to: 'https://chatgpt.com/?hints=search&q=' + assistantPrompt.value,
    target: '_blank'
  },
  { label: 'Открыть в Claude', to: 'https://claude.ai/new?q=' + assistantPrompt.value, target: '_blank' }
])
</script>
<template>
  <div class="grid gap-2">
    <B24FieldGroup>
      <B24Button label="Скопировать статью" color="air-secondary" @click="copy('page')" />
      <B24DropdownMenu :items="actions"
        ><B24Button aria-label="Другие действия со статьёй" color="air-secondary" use-dropdown
      /></B24DropdownMenu>
    </B24FieldGroup>
    <p v-if="status" role="status">{{ status }}</p>
    <textarea
      v-if="manualText"
      :value="manualText"
      aria-label="Текст для копирования"
      readonly
      @focus="($event.target as HTMLTextAreaElement).select()"
    />
  </div>
</template>
