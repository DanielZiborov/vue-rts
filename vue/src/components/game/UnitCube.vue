<template>
  <div class="unit-cube-scene">
    <div class="unit-cube" :style="cubeStyle">
      <div class="cube-face cube-face--front">
        <span class="cube-eye cube-eye--left" />
        <span class="cube-eye cube-eye--right" />
        <span class="cube-mouth" />
      </div>
      <div class="cube-face cube-face--back">
        <span class="cube-back-cross" />
      </div>
      <div class="cube-face cube-face--left">
        <span class="cube-stripe" />
      </div>
      <div class="cube-face cube-face--right">
        <span class="cube-stripe cube-stripe--alt" />
      </div>
      <div class="cube-face cube-face--top" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  groupId: { type: Number, default: 1 },
  direction: { type: Number, default: 0 },
})

const cubeStyle = computed(() => ({
  transform: `rotateX(-12deg) rotateY(${props.direction * 45}deg)`,
}))
</script>

<style scoped>
.unit-cube-scene {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 30px;
  height: 34px;
  transform: translateX(-50%);
  perspective: 150px;
  pointer-events: none;
}

.unit-cube {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 120ms linear;
}

.cube-face {
  position: absolute;
  left: 2px;
  top: 2px;
  width: 26px;
  height: 30px;
  border: 1px solid color-mix(in srgb, var(--group-color, #4f7cff), #101010 45%);
  background: var(--group-color, #4f7cff);
  backface-visibility: hidden;
}

.cube-face--front {
  transform: translateZ(13px);
  background: linear-gradient(180deg, color-mix(in srgb, var(--group-color, #4f7cff), #ffffff 18%), var(--group-color, #4f7cff));
}

.cube-eye {
  position: absolute;
  top: 8px;
  width: 4px;
  height: 5px;
  border-radius: 50%;
  background: #101820;
}

.cube-eye--left { left: 6px; }
.cube-eye--right { right: 6px; }

.cube-mouth {
  position: absolute;
  left: 50%;
  bottom: 6px;
  width: 10px;
  height: 2px;
  background: #101820;
  transform: translateX(-50%);
}

.cube-face--back {
  transform: rotateY(180deg) translateZ(13px);
  background: color-mix(in srgb, var(--group-color, #4f7cff), #101010 55%);
}

.cube-back-cross,
.cube-back-cross::after {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 14px;
  height: 2px;
  background: rgba(255, 255, 255, 0.65);
  transform: translate(-50%, -50%);
}

.cube-back-cross::after {
  content: '';
  transform: translate(-50%, -50%) rotate(90deg);
}

.cube-face--left {
  transform: rotateY(-90deg) translateZ(13px);
  background: color-mix(in srgb, var(--group-color, #4f7cff), #101010 25%);
}

.cube-stripe {
  position: absolute;
  left: 50%;
  top: 4px;
  bottom: 4px;
  width: 4px;
  background: rgba(255, 255, 255, 0.72);
  transform: translateX(-50%);
}

.cube-face--right {
  transform: rotateY(90deg) translateZ(13px);
  background: color-mix(in srgb, var(--group-color, #4f7cff), #101010 35%);
}

.cube-stripe--alt {
  left: 4px;
  right: 4px;
  top: 50%;
  bottom: auto;
  width: auto;
  height: 4px;
  transform: translateY(-50%);
}

.cube-face--top {
  width: 26px;
  height: 26px;
  transform: rotateX(90deg) translateZ(15px);
  background: color-mix(in srgb, var(--group-color, #4f7cff), #ffffff 30%);
}
</style>
