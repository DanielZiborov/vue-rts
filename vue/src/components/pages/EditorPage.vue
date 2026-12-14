<template>
  <div class="editor-page">
    <MapEditor />
    <RouterLink class="editor-back" to="/">На главную</RouterLink>
  </div>
</template>

<script setup>
import MapEditor from '@/components/editor/MapEditor.vue'
</script>

<style scoped>
.editor-page {
  position: relative;
  min-height: 100vh;
  box-sizing: border-box;
  background: #021306;
  overflow-x: hidden;
}

.editor-back {
  position: fixed;
  right: 18px;
  top: 18px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(24, 35, 29, 0.9);
  color: #b7ffc1;
  text-decoration: none;
  font: 13px Arial, sans-serif;
}
</style>