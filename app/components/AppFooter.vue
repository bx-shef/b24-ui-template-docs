<script setup lang="ts">
const { footer } = useAppConfig()
</script>

<template>
  <B24Footer>
    <template #left>
      {{ footer.credits }}
    </template>

    <template #right>
      <B24ColorModeButton v-if="footer?.colorMode" />

      <template v-if="footer?.links">
        <B24Button
          v-for="(link, index) of footer?.links"
          :key="index"
          v-bind="link" color="air-tertiary-no-accent"
        />
      </template>
      <TemplateTools />
    </template>
  </B24Footer>
</template>
