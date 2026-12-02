<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ headline?: string; title?: string; description?: string }>()
</script>
<template>
  <div style="font-family:'Template Inter';height:100%;width:100%;display:flex;flex-direction:column;justify-content:space-between;padding:64px 80px;background:#101c2f;color:#fff;border-left:10px solid #39b7ff">
    <div style="font-size:26px;color:#9cdbff">{{ headline || "Документация Битрикс24 UI" }}</div>
    <div style="display:flex;flex-direction:column;gap:20px">
      <div style="font-size:64px;font-weight:700;line-height:1.12">{{ title }}</div>
      <div style="font-size:32px;color:#d3e0ee;line-height:1.3">{{ description }}</div>
    </div>
    <div style="font-size:22px;color:#9cdbff">docs.templates.bx-shef.by</div>
  </div>
</template>
