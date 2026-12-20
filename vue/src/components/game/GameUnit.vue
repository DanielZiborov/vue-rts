<template>
  <div
      class="unit"
      :class="[{ selected }, `unit--group-${groupId}`]"
      :style="[unitStyle, groupStyle]"
      v-bind="entityAttributes"
      @click.stop="$emit('select', $event)"
  >
    <div class="unit-shadow" />
    <UnitHealthBar :health="health" :max-health="maxHealth" />

    <UnitCube
        :group-id="groupId"
        :direction="direction || 0"
        :attack-range="attackRange ?? 65"
    />

    <div v-if="selected" class="selection-circle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UnitHealthBar from './UnitHealthBar.vue'
import UnitCube from './UnitCube.vue'
import {
  getEntityAttributes,
  getGroupStyle,
} from './useGroupAppearance'

interface Props {
  unitId: number
  groupId: number
  health: number
  maxHealth: number
  x: number
  y: number
  selected: boolean
  direction?: number
  attackRange?: number
}

const props = defineProps<Props>()

defineEmits<{
  select: [event: MouseEvent]
}>()

const unitStyle = computed(() => ({
  left: `${props.x}px`,
  top: `${props.y}px`,
}))

const groupStyle = computed(() => getGroupStyle(props.groupId))

const entityAttributes = computed(() => getEntityAttributes(
    'unit',
    props.unitId,
    `Группа ${props.groupId} · HP ${Math.ceil(props.health)}`,
))
</script>

<style scoped lang="scss">
@use '@/assets/styles/tokens' as tokens;

.unit {
  position: absolute;
  left: 0;
  top: 0;
  width: 40px;
  height: 54px;
  transform: translate(-50%, -75%);
  cursor: pointer;
  z-index: 10;
  pointer-events: auto;
}

.unit-shadow {
  position: absolute;
  left: 50%;
  bottom: 1px;
  width: 30px;
  height: 12px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.3);
  transform: translateX(-50%);
}

.selection-circle {
  position: absolute;
  left: 50%;
  bottom: -1px;
  width: 36px;
  height: 16px;
  border: 2px solid tokens.$color-selection;
  border-radius: 50%;
  transform: translateX(-50%);
  pointer-events: none;
}
</style>
