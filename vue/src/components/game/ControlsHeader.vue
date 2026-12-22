<template>
  <div class="controls-row header">
    <strong>RTS · {{ activeNationName }}</strong>
    <button type="button" @click="$emit('togglePause')">
      {{ isPaused ? 'Продолжить' : 'Пауза' }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { nationName } from '@/store/game/nations'

interface Props {
  activeGroup: number
  isPaused: boolean
}

const props = defineProps<Props>()
const activeNationName = computed(() => nationName(props.activeGroup))

defineEmits<{
  togglePause: []
}>()
</script>
