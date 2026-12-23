
<template>
  <div class="unit-cube-scene">

    <div
        v-if="isSoldier"
        class="character soldier"
        :style="facingStyle"
    >

      <div class="cuboid helmet">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="helmet-band" />
            <div class="eye eye--left" />
            <div class="eye eye--right" />
            <div class="face-guard" />
          </template>
          <div v-if="face === 'top'" class="helmet-top" />
          <div v-if="face === 'back'" class="helmet-back-detail" />
        </div>
      </div>


      <div class="cuboid soldier-body">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="armor-center" />
            <div class="armor-rivet armor-rivet--left" />
            <div class="armor-rivet armor-rivet--right" />
            <div class="belt" />
          </template>
          <div v-if="face === 'back'" class="back-detail" />
        </div>
      </div>


      <div class="cuboid soldier-arm soldier-arm--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid soldier-arm soldier-arm--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>


      <div class="cuboid soldier-leg soldier-leg--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid soldier-leg soldier-leg--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>


      <div
          :key="attackAnimationId"
          class="sword"
          :class="{ 'sword--swinging': attackAnimationId > 0 }"
      >
        <div class="sword-blade" />
        <div class="sword-guard" />
        <div class="sword-handle" />
      </div>

      <div class="shield">
        <div class="shield-emblem" />
      </div>
    </div>

    <div
        v-else-if="isArcher"
        class="character archer"
        :style="facingStyle"
    >
      <div class="cuboid archer-hood">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="archer-face">
              <div class="archer-eye archer-eye--left" />
              <div class="archer-eye archer-eye--right" />
            </div>
          </template>
          <div v-if="face === 'back'" class="hood-back" />
        </div>
      </div>


      <div class="cuboid archer-body">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="archer-belt" />
            <div class="archer-buckle" />
          </template>
        </div>
      </div>


      <div class="cuboid archer-arm archer-arm--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid archer-arm archer-arm--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>


      <div class="cuboid archer-leg archer-leg--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid archer-leg archer-leg--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>


      <div class="quiver">
        <div class="quiver-arrow" />
        <div class="quiver-arrow quiver-arrow--second" />
        <div class="quiver-arrow quiver-arrow--third" />
      </div>


      <div class="bow">
        <div class="bow-string" />
      </div>


      <div
          v-if="attackAnimationId > 0"
          :key="attackAnimationId"
          class="arrow arrow--flying"
      >
        <div class="arrow-head" />
      </div>
    </div>

    <div
        v-else
        class="character worker"
        :style="facingStyle"
    >
      <div class="cuboid worker-hat">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="worker-eye worker-eye--left" />
            <div class="worker-eye worker-eye--right" />
          </template>
        </div>
      </div>

      <div class="cuboid worker-body">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        >
          <template v-if="face === 'front'">
            <div class="worker-belt" />
            <div class="worker-buckle" />
          </template>
        </div>
      </div>

      <div class="cuboid worker-arm worker-arm--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid worker-arm worker-arm--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid worker-leg worker-leg--left">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div class="cuboid worker-leg worker-leg--right">
        <div
            v-for="face in faces"
            :key="face"
            :class="`cuboid-face cuboid-face--${face}`"
        />
      </div>

      <div
          v-if="attackAnimationId > 0"
          :key="attackAnimationId"
          class="worker-tool worker-tool--swinging"
      >
        <div class="worker-tool-head" />
        <div class="worker-tool-handle" />
      </div>
      <div v-else class="worker-tool">
        <div class="worker-tool-head" />
        <div class="worker-tool-handle" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  groupId: { type: Number, default: 1 },
  direction: { type: Number, default: 2 },
  attackRange: { type: Number, default: 65 },
  attackType: { type: String, default: '' },
  role: { type: String, default: '' },
  worker: { type: Boolean, default: false },
  attackAnimationId: { type: Number, default: 0 },
})

const direction = computed(() =>
    ((props.direction % 8) + 8) % 8
)

const isWorker = computed(() =>
  props.worker || props.role === 'worker' || props.attackType === 'worker',
)

const isArcher = computed(() => {
  if (isWorker.value) return false
  if (props.role) return props.role === 'ranged'
  if (props.attackType) return props.attackType === 'ranged'
  return props.attackRange > 65
})

const isSoldier = computed(() => !isWorker.value && !isArcher.value)

const faces = [
  'front',
  'back',
  'left',
  'right',
  'top',
  'bottom',
]


const facingStyle = computed(() => ({
  '--facing-angle': `${(2 - direction.value) * 45}deg`,
}))
</script>

<style scoped lang="scss">
.unit-cube-scene {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 40px;
  height: 48px;
  transform: translateX(-50%);
  perspective: 180px;
  perspective-origin: 50% 45%;
  pointer-events: none;
}

.character {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: rotateY(var(--facing-angle));
  transform-origin: 50% 50%;
}



.cuboid {
  position: absolute;
  width: var(--w);
  height: var(--h);
  transform-style: preserve-3d;
}

.cuboid-face {
  position: absolute;
  left: 50%;
  top: 50%;
  box-sizing: border-box;
  backface-visibility: visible;
}

.cuboid-face--front {
  width: var(--w);
  height: var(--h);
  transform:
      translate(-50%, -50%)
      translateZ(calc(var(--d) / 2));
  background: var(--front);
}


.cuboid-face--back {
  width: var(--w);
  height: var(--h);
  transform:
      translate(-50%, -50%)
      rotateY(180deg)
      translateZ(calc(var(--d) / 2));
  background: var(--back);
}


.cuboid-face--left {
  width: var(--d);
  height: var(--h);
  transform:
      translate(-50%, -50%)
      rotateY(-90deg)
      translateZ(calc(var(--w) / 2));
  background: var(--side);
}

.cuboid-face--right {
  width: var(--d);
  height: var(--h);
  transform:
      translate(-50%, -50%)
      rotateY(90deg)
      translateZ(calc(var(--w) / 2));
  background: var(--side);
}


.cuboid-face--top {
  width: var(--w);
  height: var(--d);
  transform:
      translate(-50%, -50%)
      rotateX(90deg)
      translateZ(calc(var(--h) / 2));
  background: var(--top);
}


.cuboid-face--bottom {
  width: var(--w);
  height: var(--d);
  transform:
      translate(-50%, -50%)
      rotateX(-90deg)
      translateZ(calc(var(--h) / 2));
  background: var(--bottom);
}



.soldier {
  --armor: var(--group-color, #4f7cff);
}

.helmet {
  --w: 18px;
  --h: 15px;
  --d: 16px;
  --front: linear-gradient(135deg, #e4d4a3, #a18d61);
  --back: #82704c;
  --side: linear-gradient(90deg, #796747, #b5a078);
  --top: #e6d5a7;
  --bottom: #756344;

  left: 11px;
  top: 3px;
  z-index: 5;
}

.helmet-band {
  position: absolute;
  left: 0;
  right: 0;
  top: 5px;
  height: 3px;
  background: #65563d;
}

.helmet-top {
  position: absolute;
  inset: 1px 3px;
  border-radius: 50% 50% 0 0;
  background: #e6d5a7;
}

.eye {
  position: absolute;
  top: 9px;
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #252525;
}

.eye--left {
  left: 4px;
}

.eye--right {
  right: 4px;
}

.face-guard {
  position: absolute;
  left: 4px;
  right: 4px;
  bottom: 0;
  height: 3px;
  background: #a58d5d;
}

.helmet-back-detail {
  position: absolute;
  left: 7px;
  top: 3px;
  width: 4px;
  height: 9px;
  background: #65563d;
}

.soldier-body {
  --w: 22px;
  --h: 22px;
  --d: 15px;
  --front: linear-gradient(
      90deg,
      color-mix(in srgb, var(--armor), black 25%),
      var(--armor),
      color-mix(in srgb, var(--armor), white 15%)
  );
  --back: color-mix(in srgb, var(--armor), black 40%);
  --side: color-mix(in srgb, var(--armor), black 30%);
  --top: color-mix(in srgb, var(--armor), white 20%);
  --bottom: #443c30;

  left: 9px;
  top: 19px;
  z-index: 3;
}

.armor-center {
  position: absolute;
  left: 50%;
  top: 2px;
  bottom: 5px;
  width: 2px;
  transform: translateX(-50%);
  background: rgba(255, 255, 255, .3);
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
  left: 3px;
}

.armor-rivet--right {
  right: 3px;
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

.back-detail {
  position: absolute;
  left: 50%;
  top: 3px;
  bottom: 3px;
  width: 3px;
  transform: translateX(-50%);
  background: #82704b;
}

.soldier-arm {
  --w: 7px;
  --h: 13px;
  --d: 7px;
  --front: linear-gradient(90deg, #a18c60, #e0cea0);
  --back: #756344;
  --side: #a18c60;
  --top: #e0cea0;
  --bottom: #65543b;

  top: 23px;
  z-index: 2;
}

.soldier-arm--left {
  left: 3px;
}

.soldier-arm--right {
  right: 3px;
}

.soldier-leg {
  --w: 8px;
  --h: 9px;
  --d: 10px;
  --front: #66513a;
  --back: #403326;
  --side: #51402f;
  --top: #806344;
  --bottom: #30271f;

  top: 39px;
  z-index: 2;
}

.soldier-leg--left {
  left: 11px;
}

.soldier-leg--right {
  right: 11px;
}



.sword {
  position: absolute;
  z-index: 6;
  left: 0;
  top: 17px;
  width: 8px;
  height: 23px;
  --sword-rest-angle: -25deg;
  transform-origin: bottom center;
  transform: rotate(var(--sword-rest-angle));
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

.sword--swinging {
  animation: sword-swing .3s ease-out;
}

@keyframes sword-swing {
  0% {
    transform: rotate(var(--sword-rest-angle));
  }
  45% {
    transform: rotate(calc(var(--sword-rest-angle) + 90deg));
  }
  100% {
    transform: rotate(var(--sword-rest-angle));
  }
}



.shield {
  position: absolute;
  z-index: 6;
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



.archer {
  --armor: var(--group-color, #4f7cff);
}

.archer-hood {
  --w: 22px;
  --h: 19px;
  --d: 18px;
  --front: linear-gradient(
      135deg,
      color-mix(in srgb, var(--armor), white 18%),
      color-mix(in srgb, var(--armor), black 35%)
  );
  --back: color-mix(in srgb, var(--armor), black 45%);
  --side: color-mix(in srgb, var(--armor), black 25%);
  --top: color-mix(in srgb, var(--armor), white 25%);
  --bottom: #403326;

  left: 9px;
  top: 3px;
  z-index: 5;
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

.hood-back {
  position: absolute;
  inset: 3px;
  border: 1px solid rgba(0, 0, 0, .2);
}

.archer-body {
  --w: 22px;
  --h: 21px;
  --d: 15px;
  --front: linear-gradient(90deg, #60452b, #987044, #60452b);
  --back: #533c27;
  --side: #60452b;
  --top: #987044;
  --bottom: #493321;

  left: 9px;
  top: 21px;
  z-index: 3;
}

.archer-belt {
  position: absolute;
  left: -1px;
  right: -1px;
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
  --w: 7px;
  --h: 12px;
  --d: 7px;
  --front: #9b7549;
  --back: #59432d;
  --side: #755334;
  --top: #b18b5c;
  --bottom: #493321;

  top: 24px;
  z-index: 2;
}

.archer-arm--left {
  left: 3px;
}

.archer-arm--right {
  right: 3px;
}

.archer-leg {
  --w: 8px;
  --h: 9px;
  --d: 10px;
  --front: #59432d;
  --back: #38291c;
  --side: #493321;
  --top: #79502e;
  --bottom: #30271f;

  top: 39px;
  z-index: 2;
}

.archer-leg--left {
  left: 11px;
}

.archer-leg--right {
  right: 11px;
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

.arrow--flying {
  animation: arrow-fly .4s ease-out forwards;
}

@keyframes arrow-fly {
  0% {
    opacity: 1;
    transform: translate(0, 0) rotate(-35deg);
  }
  100% {
    opacity: 0;
    transform: translate(35px, -20px) rotate(-35deg);
  }
}

.worker {
  --armor: var(--group-color, #4f7cff);
}

.worker-hat {
  --w: 18px;
  --h: 8px;
  --d: 16px;
  --front: linear-gradient(135deg, #d8b25c, #8a6a2e);
  --back: #7a5d2a;
  --side: #a9833d;
  --top: #e6c777;
  --bottom: #6b5125;

  left: 11px;
  top: 5px;
  z-index: 5;
}

.worker-eye {
  position: absolute;
  top: 4px;
  width: 3px;
  height: 2px;
  background: #241d17;
}

.worker-eye--left {
  left: 4px;
}

.worker-eye--right {
  right: 4px;
}

.worker-body {
  --w: 22px;
  --h: 20px;
  --d: 15px;
  --front: linear-gradient(
      90deg,
      color-mix(in srgb, var(--armor), black 35%),
      color-mix(in srgb, var(--armor), white 10%),
      color-mix(in srgb, var(--armor), black 25%)
  );
  --back: color-mix(in srgb, var(--armor), black 48%);
  --side: color-mix(in srgb, var(--armor), black 38%);
  --top: color-mix(in srgb, var(--armor), white 18%);
  --bottom: #443c30;

  left: 9px;
  top: 19px;
  z-index: 3;
}

.worker-belt {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 5px;
  height: 3px;
  background: #493321;
}

.worker-buckle {
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 4px;
  height: 4px;
  transform: translateX(-50%);
  background: #d9b66f;
  border: 1px solid #66502c;
}

.worker-arm {
  --w: 7px;
  --h: 12px;
  --d: 7px;
  --front: color-mix(in srgb, var(--armor), white 15%);
  --back: color-mix(in srgb, var(--armor), black 45%);
  --side: color-mix(in srgb, var(--armor), black 25%);
  --top: color-mix(in srgb, var(--armor), white 25%);
  --bottom: #493321;

  top: 23px;
  z-index: 2;
}

.worker-arm--left {
  left: 3px;
}

.worker-arm--right {
  right: 3px;
}

.worker-leg {
  --w: 8px;
  --h: 9px;
  --d: 10px;
  --front: #59432d;
  --back: #38291c;
  --side: #493321;
  --top: #79502e;
  --bottom: #30271f;

  top: 39px;
  z-index: 2;
}

.worker-leg--left {
  left: 11px;
}

.worker-leg--right {
  right: 11px;
}

.worker-tool {
  position: absolute;
  z-index: 6;
  left: 27px;
  top: 18px;
  width: 8px;
  height: 24px;
  transform-origin: bottom center;
  transform: rotate(18deg);
}

.worker-tool--swinging {
  animation: worker-tool-swing .3s ease-out;
}

.worker-tool-handle {
  position: absolute;
  left: 3px;
  top: 0;
  width: 3px;
  height: 20px;
  background: #7a5a35;
}

.worker-tool-head {
  position: absolute;
  left: 0;
  top: 0;
  width: 10px;
  height: 4px;
  border-radius: 2px;
  background: #9aa0a6;
}

@keyframes worker-tool-swing {
  0% {
    transform: rotate(18deg);
  }
  45% {
    transform: rotate(-55deg);
  }
  100% {
    transform: rotate(18deg);
  }
}
</style>
