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

    <UnitOutfit
        :group-id="groupId"
        :direction="direction ?? 2"
        :attack-range="attackRange ?? 65"
        :attack-type="attackType"
        :role="role"
        :worker="worker ?? false"
        :attack-animation-id="attackAnimationId ?? 0"
    />
    <div
        v-if="hitAnimationId"
        :key="hitAnimationId"
        class="damage-star"
    >
      ✦
    </div>

    <div v-if="selected" class="selection-circle" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import UnitHealthBar from './UnitHealthBar.vue'
import UnitOutfit from './UnitOutfit.vue'
import { nationName } from '@/store/game/nations'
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
  attackType?: string
  role?: string
  worker?: boolean
  attackAnimationId?: number
  hitAnimationId?: number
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
    `${nationName(props.groupId)} · HP ${Math.ceil(props.health)}`,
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
.damage-star {
  position: absolute;
  z-index: 20;
  left: 50%;
  top: -12px;
  color: #ffe66d;
  font-size: 23px;
  font-weight: bold;
  pointer-events: none;
  animation: damage-star-animation 0.45s ease-out forwards;
}

@keyframes damage-star-animation {
  0% {
    opacity: 0;
    transform: translate(-50%, 10px) scale(0.3) rotate(0deg);
  }

  35% {
    opacity: 1;
    transform: translate(-50%, -5px) scale(1.3) rotate(35deg);
  }

  100% {
    opacity: 0;
    transform: translate(-50%, -22px) scale(0.7) rotate(75deg);
  }
}
</style>
