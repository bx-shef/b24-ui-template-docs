<template>
  <B24Container>
    <B24Page>
      <template #left>
        <B24PageAside class="lg:pt-8">
          <DocsNavigation />
        </B24PageAside>
      </template>

      <slot />
    </B24Page>
  </B24Container>
</template>
