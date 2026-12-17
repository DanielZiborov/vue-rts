<template>
  <section class="editor-victory">
    <strong>Режим победы</strong>
    <select v-model="state.victory.mode">
      <option
        v-for="mode in modes"
        :key="mode.value"
        :value="mode.value"
      >{{ mode.name }}</option>
    </select>

    <label v-if="isEconomy">
      Цель по золоту
      <input v-model.number="state.victory.goldTarget" type="number" min="10" step="10">
    </label>

    <small>{{ activeMode.name }}</small>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useMapEditor } from '@/composables/useMapEditor'
import { VICTORY_MODES } from '@/store/game/victory'

const { state } = useMapEditor()

const modes = Object.values(VICTORY_MODES)

const isEconomy = computed(() => state.victory.mode === 'economy_gold')

const activeMode = computed(() => VICTORY_MODES[state.victory.mode] || VICTORY_MODES.destroy_all)
</script>

<style scoped>
.editor-victory {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  background: rgba(24, 35, 29, 0.85);
}

.editor-victory strong {
  color: #b7ffc1;
}

.editor-victory label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.editor-victory select,
.editor-victory input {
  padding: 5px 7px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: inherit;
}

.editor-victory select option {
  color: #000;
  background: #fff;
}

.editor-victory input {
  width: 90px;
}
</style>