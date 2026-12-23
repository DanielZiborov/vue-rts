<template>
  <div class="map-editor">
    <header class="map-editor-header">
      <h1>Редактор карты</h1>
      <span class="map-editor-size">Карта: {{ size }}×{{ size }}</span>
    </header>

    <div class="map-editor-layout">
      <div class="map-editor-stage">
        <EditorGrid />
      </div>

      <aside class="map-editor-sidebar">
        <section class="editor-size-setup">
          <label>
            Количество секций на сторону:
            <input v-model.number="sizeInput" type="number" min="2" max="12">
          </label>
          <button type="button" @click="applySize">Создать карту N×N</button>
          <button type="button" @click="clearAll">Очистить</button>
        </section>

        <EditorPalette />

        <EditorActions />

        <EditorVictory />
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useMapEditor } from '@/composables/useMapEditor'
import EditorGrid from './EditorGrid.vue'
import EditorPalette from './EditorPalette.vue'
import EditorActions from './EditorActions.vue'
import EditorVictory from './EditorVictory.vue'

const editor = useMapEditor()

const size = computed(() => editor.state.size)
const sizeInput = ref(size.value)

const applySize = () => editor.initGrid(sizeInput.value)
const clearAll = () => editor.clearAll()
</script>

<style scoped lang="scss">
.map-editor {
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  gap: 14px;
  padding: 20px;
  color: #eef5ee;
  overflow: hidden;
}

.map-editor-header {
  flex: 0 0 auto;
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding-right: 140px;
}

.map-editor-header h1 {
  margin: 0;
  font-size: 22px;
}

.map-editor-size {
  font-size: 13px;
  color: #b7ffc1;
}

.map-editor-layout {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: minmax(0, 1fr);
  gap: 14px;
  min-height: 0;
  overflow: hidden;
}

.map-editor-stage {
  min-width: 0;
  min-height: 0;
  display: flex;
  overflow: hidden;
}

.map-editor-sidebar {
  display: grid;
  gap: 10px;
  align-content: start;
  min-width: 0;
  min-height: 0;
  overflow-y: auto;
}

.editor-size-setup {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  background: rgba(24, 35, 29, 0.85);
}

.editor-size-setup input {
  width: 70px;
  margin-left: 6px;
  padding: 4px 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
}

.map-editor button {
  padding: 6px 10px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: inherit;
  cursor: pointer;
}

.map-editor button:hover {
  border-color: rgba(143, 255, 161, 0.75);
  background: rgba(143, 255, 161, 0.14);
}
</style>