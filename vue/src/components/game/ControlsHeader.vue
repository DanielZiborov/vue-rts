<template>
  <div class="controls-row header">
    <strong>RTS · группа {{ activeGroup }}</strong>
    <div class="header-actions">
      <button
        type="button"
        :class="{ active: showDiplomacy }"
        aria-label="Дипломатия"
        :aria-pressed="showDiplomacy"
        @click="showDiplomacy = !showDiplomacy"
      >
        Политика
      </button>
      <button type="button" @click="$emit('togglePause')">
        {{ isPaused ? 'Продолжить' : 'Пауза' }}
      </button>
      <button
        type="button"
        :aria-expanded="isExpanded"
        @click="$emit('toggleExpanded')"
      >
        {{ isExpanded ? 'Свернуть' : 'Панель' }}
      </button>
    </div>
  </div>

  <div class="controls-row">
    <label for="scenario">Сценарий</label>
    <select id="scenario" :value="scenario" @change="changeScenario">
      <option value="skirmish">Стычка</option>
      <option value="crossfire">Перекрёстный бой</option>
    </select>
  </div>

  <DiplomacyPanel v-if="showDiplomacy" />
</template>

<script setup lang="ts">
import { ref } from 'vue'

import DiplomacyPanel from './DiplomacyPanel.vue'

interface Props {
  activeGroup: number
  isPaused: boolean
  isExpanded: boolean
  scenario: string
}

defineProps<Props>()

const emit = defineEmits<{
  togglePause: []
  toggleExpanded: []
  changeScenario: [scenario: string]
}>()

const showDiplomacy = ref(false)

const changeScenario = (event: Event) => {
  const target = event.target
  if (target instanceof HTMLSelectElement)
    emit('changeScenario', target.value)
}
</script>

<style scoped lang="scss">
.header-actions {
  display: flex;
  gap: 6px;
}
</style>