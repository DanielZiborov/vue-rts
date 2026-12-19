
<template>
  <div class="unit-cube-scene">
    <div
        class="soldier"
        :class="`soldier--direction-${direction}`"
    >
      <!-- Шлем -->
      <div class="helmet">
        <div class="helmet-top" />
        <div class="helmet-band" />
        <div class="eye eye--left" />
        <div class="eye eye--right" />
        <div class="face-guard" />
      </div>

      <!-- Корпус -->
      <div class="body">
        <div class="armor">
          <div class="armor-center" />
          <div class="armor-rivet armor-rivet--left" />
          <div class="armor-rivet armor-rivet--right" />
        </div>
        <div class="belt" />
      </div>

      <!-- Левая рука -->
      <div class="arm arm--left" />

      <!-- Правая рука -->
      <div class="arm arm--right" />

      <!-- Меч -->
      <div class="sword">
        <div class="sword-blade" />
        <div class="sword-guard" />
        <div class="sword-handle" />
      </div>

      <!-- Щит -->
      <div class="shield">
        <div class="shield-emblem" />
      </div>

      <!-- Задняя броня -->
      <div class="back-armor">
        <div class="back-detail" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  groupId: { type: Number, default: 1 },
  direction: { type: Number, default: 0 },
})

const direction = computed(() =>
    ((props.direction % 8) + 8) % 8
)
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

/* Шлем */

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

.eye--left { left: 4px; }
.eye--right { right: 4px; }

.face-guard {
  position: absolute;
  left: 5px;
  right: 5px;
  bottom: 0;
  height: 3px;
  background: #a58d5d;
}

/* Корпус */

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

.armor-rivet--left { left: 2px; }
.armor-rivet--right { right: 2px; }

.belt {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 4px;
  height: 3px;
  background: #57412d;
  border-top: 1px solid #c2a66d;
}

/* Руки */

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

.arm--left { left: 3px; }
.arm--right { right: 3px; }

/* Меч */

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

/* Щит */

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

/* Задняя броня */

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

/* Направления: показываем условный вид со спины */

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

/* При виде сбоку */

.soldier--direction-0 .shield,
.soldier--direction-0 .sword,
.soldier--direction-4 .shield,
.soldier--direction-4 .sword {
  opacity: 1;
}
</style>
