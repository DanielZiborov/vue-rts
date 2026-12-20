
<template>
  <div class="unit-cube-scene">
    <div
        v-if="!isArcher"
        class="soldier"
        :class="`soldier--direction-${direction}`"
    >
      <div class="helmet">
        <div class="helmet-top" />
        <div class="helmet-band" />
        <div class="eye eye--left" />
        <div class="eye eye--right" />
        <div class="face-guard" />
      </div>

      <div class="body">
        <div class="armor">
          <div class="armor-center" />
          <div class="armor-rivet armor-rivet--left" />
          <div class="armor-rivet armor-rivet--right" />
        </div>
        <div class="belt" />
      </div>

      <div class="arm arm--left" />
      <div class="arm arm--right" />

      <div class="sword">
        <div class="sword-blade" />
        <div class="sword-guard" />
        <div class="sword-handle" />
      </div>

      <div class="shield">
        <div class="shield-emblem" />
      </div>

      <div class="back-armor">
        <div class="back-detail" />
      </div>
    </div>

    <div
        v-else
        class="archer"
        :class="`archer--direction-${direction}`"
    >
      <div class="archer-hood">
        <div class="archer-face">
          <div class="archer-eye archer-eye--left" />
          <div class="archer-eye archer-eye--right" />
        </div>
      </div>

      <div class="archer-body">
        <div class="archer-tunic">
          <div class="archer-belt" />
          <div class="archer-buckle" />
        </div>
      </div>

      <div class="archer-arm archer-arm--left" />
      <div class="archer-arm archer-arm--right" />

      <div class="quiver">
        <div class="quiver-arrow" />
        <div class="quiver-arrow quiver-arrow--second" />
        <div class="quiver-arrow quiver-arrow--third" />
      </div>

      <div class="bow">
        <div class="bow-string" />
      </div>

      <div class="arrow">
        <div class="arrow-head" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  groupId: { type: Number, default: 1 },
  direction: { type: Number, default: 0 },
  attackRange: { type: Number, default: 65 },
})

const direction = computed(() =>
    ((props.direction % 8) + 8) % 8
)

const isArcher = computed(() => props.attackRange > 65)
</script>

<style scoped>
.unit-cube-scene {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 40px;
  height: 48px;
  transform: translateX(-50%);
  pointer-events: none;
}

.soldier {
  position: absolute;
  inset: 0;
  --armor: var(--group-color, #4f7cff);
}

.helmet {
  position: absolute;
  z-index: 4;
  left: 11px;
  top: 2px;
  width: 18px;
  height: 17px;
  border: 1px solid #65543b;
  border-radius: 7px 7px 4px 4px;
  background: linear-gradient(135deg, #e4d4a3, #93805a);
}

.helmet-top {
  position: absolute;
  left: 3px;
  top: -3px;
  width: 12px;
  height: 7px;
  border-radius: 50% 50% 0 0;
  background: #e6d5a7;
  border: 1px solid #766544;
}

.helmet-band {
  position: absolute;
  top: 6px;
  left: 0;
  right: 0;
  height: 3px;
  background: #65563d;
}

.eye {
  position: absolute;
  top: 10px;
  width: 3px;
  height: 3px;
  background: #252525;
  border-radius: 50%;
}

.eye--left {
  left: 4px;
}

.eye--right {
  right: 4px;
}

.face-guard {
  position: absolute;
  left: 5px;
  right: 5px;
  bottom: 0;
  height: 3px;
  background: #a58d5d;
}

.body {
  position: absolute;
  z-index: 3;
  left: 9px;
  top: 18px;
  width: 22px;
  height: 24px;
  border-radius: 5px 5px 4px 4px;
  background: linear-gradient(
      90deg,
      color-mix(in srgb, var(--armor), black 25%),
      var(--armor),
      color-mix(in srgb, var(--armor), white 15%)
  );
  border: 1px solid color-mix(in srgb, var(--armor), black 40%);
}

.armor {
  position: absolute;
  inset: 3px 3px 5px;
  border: 1px solid rgba(235, 220, 175, .8);
  border-radius: 3px;
  background: linear-gradient(
      135deg,
      rgba(255,255,255,.2),
      transparent
  );
}

.armor-center {
  position: absolute;
  left: 50%;
  top: 2px;
  bottom: 2px;
  width: 2px;
  transform: translateX(-50%);
  background: rgba(255,255,255,.25);
}

.armor-rivet {
  position: absolute;
  top: 4px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #e9d5a0;
}

.armor-rivet--left {
  left: 2px;
}

.armor-rivet--right {
  right: 2px;
}

.belt {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 3px;
  background: #57412d;
  border-top: 1px solid #c2a66d;
}

.arm {
  position: absolute;
  z-index: 2;
  top: 22px;
  width: 7px;
  height: 13px;
  border: 1px solid #65543b;
  border-radius: 3px;
  background: linear-gradient(90deg, #a18c60, #e0cea0);
}

.arm--left {
  left: 3px;
}

.arm--right {
  right: 3px;
}

.sword {
  position: absolute;
  z-index: 5;
  left: 0;
  top: 17px;
  width: 8px;
  height: 23px;
  transform: rotate(-25deg);
}

.sword-blade {
  position: absolute;
  left: 3px;
  top: 0;
  width: 3px;
  height: 16px;
  background: linear-gradient(90deg, #87939d, white, #87939d);
  clip-path: polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%);
}

.sword-guard {
  position: absolute;
  top: 15px;
  left: 0;
  width: 9px;
  height: 3px;
  border-radius: 2px;
  background: #d9bd7e;
}

.sword-handle {
  position: absolute;
  top: 18px;
  left: 3px;
  width: 3px;
  height: 6px;
  background: #60432c;
}

.shield {
  position: absolute;
  z-index: 5;
  right: 0;
  top: 21px;
  width: 12px;
  height: 16px;
  background: #d5b77a;
  border: 1px solid #76603e;
  clip-path: polygon(0 0, 100% 0, 90% 70%, 50% 100%, 10% 70%);
}

.shield-emblem {
  position: absolute;
  inset: 3px;
  background: var(--armor);
  clip-path: polygon(50% 0, 100% 30%, 50% 100%, 0 30%);
}

.back-armor {
  display: none;
  position: absolute;
  z-index: 4;
  left: 10px;
  top: 19px;
  width: 20px;
  height: 22px;
  background: linear-gradient(90deg, #796b4f, #d3c29a, #796b4f);
  border: 1px solid #514733;
  border-radius: 4px;
}

.back-detail {
  position: absolute;
  left: 50%;
  top: 3px;
  bottom: 3px;
  width: 3px;
  transform: translateX(-50%);
  background: #82704b;
}

.soldier--direction-4 .helmet,
.soldier--direction-4 .body {
  display: none;
}

.soldier--direction-4 .back-armor {
  display: block;
}

.soldier--direction-4 .eye {
  display: none;
}

.soldier--direction-4 .sword {
  transform: rotate(25deg);
}

.soldier--direction-0 .shield,
.soldier--direction-0 .sword,
.soldier--direction-4 .shield,
.soldier--direction-4 .sword {
  opacity: 1;
}

.archer {
  position: absolute;
  inset: 0;
  --armor: var(--group-color, #4f7cff);
}

.archer-hood {
  position: absolute;
  z-index: 5;
  left: 9px;
  top: 2px;
  width: 22px;
  height: 21px;
  border-radius: 11px 11px 7px 7px;
  background: linear-gradient(135deg, #536044, #263b2a);
  border: 1px solid #18291d;
}

.archer-face {
  position: absolute;
  left: 4px;
  right: 4px;
  bottom: 2px;
  height: 11px;
  border-radius: 4px 4px 6px 6px;
  background: #c99c70;
}

.archer-eye {
  position: absolute;
  top: 4px;
  width: 3px;
  height: 2px;
  background: #241d17;
}

.archer-eye--left {
  left: 3px;
}

.archer-eye--right {
  right: 3px;
}

.archer-body {
  position: absolute;
  z-index: 3;
  left: 9px;
  top: 21px;
  width: 22px;
  height: 22px;
  border: 1px solid #3d3325;
  border-radius: 5px;
  background: linear-gradient(90deg, #60452b, #987044, #60452b);
}

.archer-tunic {
  position: absolute;
  inset: 3px;
  border: 1px solid rgba(220, 190, 130, .5);
  border-radius: 3px;
}

.archer-belt {
  position: absolute;
  left: -3px;
  right: -3px;
  bottom: 5px;
  height: 3px;
  background: #493321;
}

.archer-buckle {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 4px;
  height: 4px;
  transform: translateX(-50%);
  background: #d9b66f;
  border: 1px solid #66502c;
}

.archer-arm {
  position: absolute;
  z-index: 2;
  top: 24px;
  width: 7px;
  height: 12px;
  border-radius: 3px;
  background: #9b7549;
  border: 1px solid #59432d;
}

.archer-arm--left {
  left: 3px;
  transform: rotate(15deg);
}

.archer-arm--right {
  right: 3px;
  transform: rotate(-15deg);
}

.quiver {
  position: absolute;
  z-index: 2;
  left: 27px;
  top: 14px;
  width: 8px;
  height: 19px;
  transform: rotate(15deg);
  border: 1px solid #38291c;
  border-radius: 3px;
  background: #79502e;
}

.quiver-arrow {
  position: absolute;
  left: 1px;
  top: -5px;
  width: 2px;
  height: 10px;
  background: #d8d0b5;
  transform: rotate(-10deg);
}

.quiver-arrow--second {
  left: 3px;
  transform: rotate(5deg);
}

.quiver-arrow--third {
  left: 5px;
  transform: rotate(15deg);
}

.bow {
  position: absolute;
  z-index: 6;
  left: 0;
  top: 17px;
  width: 13px;
  height: 25px;
  border: 3px solid #744322;
  border-left: none;
  border-radius: 0 100% 100% 0;
  transform: rotate(-5deg);
}

.bow-string {
  position: absolute;
  right: 0;
  top: -2px;
  width: 1px;
  height: 23px;
  background: #e4d6b6;
  transform: rotate(-5deg);
}

.arrow {
  position: absolute;
  z-index: 7;
  left: 8px;
  top: 25px;
  width: 19px;
  height: 2px;
  background: #ded1ad;
  transform: rotate(-35deg);
}

.arrow-head {
  position: absolute;
  right: -4px;
  top: -2px;
  width: 0;
  height: 0;
  border-top: 3px solid transparent;
  border-bottom: 3px solid transparent;
  border-left: 5px solid #aaaeb4;
}

.archer--direction-4 .archer-face {
  display: none;
}

.archer--direction-4 .archer-hood {
  background: linear-gradient(135deg, #536044, #263b2a);
}

.archer--direction-4 .archer-body {
  background: linear-gradient(90deg, #60452b, #987044, #60452b);
}
</style>
