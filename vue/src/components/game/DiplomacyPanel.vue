<template>
  <section class="diplomacy-window" role="dialog" aria-label="Политика">
    <header class="diplomacy-header">
      <div class="diplomacy-title">
        <strong>Политика</strong>
        <label class="player-nation-select">
          <span>Нация:</span>
          <select :value="playerGroup" @change="changePlayerNation">
            <option
              v-for="nation in allNations"
              :key="nation.id"
              :value="nation.id"
            >
              {{ nation.name }}
            </option>
          </select>
        </label>
      </div>
      <button
        type="button"
        class="diplomacy-close"
        aria-label="Закрыть"
        @click="$emit('close')"
      >
        ×
      </button>
    </header>

    <div class="player-strength">
      <span>Сила игрока:</span>
      <strong>{{ formatStrength(playerStrength) }}</strong>
    </div>

    <div class="nations-picker">
      <label class="nations-select-label">
        <span>Выбор нации:</span>
        <select :value="selectedNationId" @change="changeSelectedNation">
          <option
            v-for="nation in nations"
            :key="nation.id"
            :value="nation.id"
          >
            {{ nation.name }}
          </option>
        </select>
      </label>

      <div v-if="selectedNation" class="selected-nation">
        <div class="selected-nation-info">
          <span class="nation-name" :style="{ color: selectedNation.color }">
            {{ selectedNation.name }}
          </span>
          <span
            class="nation-status"
            :class="`nation-status--${relationOf(selectedNation.id)}`"
          >
            {{ relationLabel(selectedNation.id) }}
          </span>
          <span class="nation-strength">
            Сила: {{ formatStrength(strengthOf(selectedNation.id)) }}
          </span>
        </div>
        <span class="nation-actions">
          <button
            type="button"
            :disabled="relationOf(selectedNation.id) === 'ally' || hasPending(selectedNation.id)"
            @click="askAlliance(selectedNation.id)"
          >
            Союз
          </button>
          <button
            type="button"
            :disabled="relationOf(selectedNation.id) === 'war'"
            @click="declareRivalry(selectedNation.id)"
          >
            Соперничество
          </button>
        </span>
      </div>
    </div>

    <small v-if="pendingForPlayer.length">
      Ожидают ответа: {{ pendingForPlayer.length }}
    </small>

    <div class="diplomacy-log">
      <strong>Лог</strong>
      <div v-if="recentMessages.length" class="diplomacy-log-entries">
        <small v-for="(message, index) in recentMessages" :key="index">
          {{ message }}
        </small>
      </div>
      <small v-else>Событий пока нет</small>
    </div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useStore } from 'vuex'
import { useNations } from '@/composables/useNations'
import { useAllianceAI } from '@/composables/useAllianceAI'
import {
  NATIONS,
  RELATION_LABELS,
  declareWar,
  ensureNationsState,
  getRelation,
  nationStrength,
  otherNations,
  requestAlliance
} from '@/store/game/nations'

defineEmits(['close'])

const store = useStore()
useNations(store)
useAllianceAI(store)

const playerGroup = ref(store.state.game.activeGroup || 1)
const allNations = computed(() => Object.values(NATIONS))
const nations = computed(() => otherNations(playerGroup.value))
const selectedNationId = ref(nations.value[0]?.id ?? null)

watch(playerGroup, (groupId) => {
  selectedNationId.value = otherNations(groupId)[0]?.id ?? null
})

const selectedNation = computed(() =>
  nations.value.find(nation => nation.id === selectedNationId.value) ||
  nations.value[0] ||
  null
)

const diplomacy = computed(() => ensureNationsState(store.state.game))
const pendingForPlayer = computed(() =>
  (diplomacy.value.pendingAlliance || []).filter(
    request => request.from === playerGroup.value
  )
)
const recentMessages = computed(() =>
  diplomacy.value.messages || []
)

const playerStrength = computed(() =>
  nationStrength(store.state.game, playerGroup.value)
)

const strengthOf = (nationId) =>
  nationStrength(store.state.game, nationId)

const formatStrength = (value) => Math.round(value)

const relationOf = (nationId) =>
  getRelation(store.state.game, playerGroup.value, nationId)

const relationLabel = (nationId) =>
  RELATION_LABELS[relationOf(nationId)] || relationOf(nationId)

const hasPending = (nationId) =>
  (diplomacy.value.pendingAlliance || []).some(
    request => request.from === playerGroup.value && request.to === nationId
  )

const changePlayerNation = (event) => {
  const target = event.target
  if (!(target instanceof HTMLSelectElement))
    return
  playerGroup.value = Number(target.value)
}

const changeSelectedNation = (event) => {
  const target = event.target
  if (!(target instanceof HTMLSelectElement))
    return
  selectedNationId.value = Number(target.value)
}

const askAlliance = (nationId) => {
  requestAlliance(store.state.game, playerGroup.value, nationId)
}

const declareRivalry = (nationId) => {
  declareWar(store.state.game, playerGroup.value, nationId)
}
</script>

<style scoped>
.diplomacy-window {
  position: absolute;
  top: 60px;
  right: 16px;
  z-index: 2600;
  display: grid;
  gap: 10px;
  width: min(620px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 14px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 12px;
  background: linear-gradient(145deg, rgba(24, 35, 29, 0.97), rgba(8, 15, 11, 0.95));
  box-shadow: 0 18px 42px rgba(0, 0, 0, 0.45);
  color: #f5f8f5;
  font: 13px/1.45 Arial, sans-serif;
  backdrop-filter: blur(8px);
}

.diplomacy-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.diplomacy-title {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.diplomacy-title strong {
  color: #b7ffc1;
  font-size: 15px;
  letter-spacing: 0.02em;
}

.player-nation-select {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #d3d9d2;
  font-size: 12px;
}

.player-nation-select select {
  min-height: 28px;
  padding: 4px 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: 12px/1.2 Arial, sans-serif;
  cursor: pointer;
}

.player-nation-select option {
  color: #172019;
}

.diplomacy-close {
  width: 30px;
  height: 30px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: 18px/1 Arial, sans-serif;
  cursor: pointer;
}

.diplomacy-close:hover {
  border-color: rgba(143, 255, 161, 0.75);
  background: rgba(143, 255, 161, 0.14);
}

.player-strength {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.07);
}

.player-strength strong {
  color: #b7ffc1;
}

.nations-picker {
  display: grid;
  gap: 8px;
}

.nations-select-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.07);
  color: #d3d9d2;
  font-size: 12px;
}

.nations-select-label select {
  min-height: 28px;
  min-width: 180px;
  padding: 4px 8px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: 12px/1.2 Arial, sans-serif;
  cursor: pointer;
}

.nations-select-label option {
  color: #172019;
}

.selected-nation {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.16);
}

.selected-nation-info {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
}

.nation-name {
  font-weight: 600;
}

.nation-strength {
  font-weight: 600;
  white-space: nowrap;
}

.nation-status {
  display: inline-block;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10px;
  background: rgba(255, 255, 255, 0.1);
  white-space: nowrap;
}

.nation-status--war { color: #ff9a94; }
.nation-status--ally { color: #9dffa8; }
.nation-status--neutral { color: #ffe08a; }

.nation-actions {
  display: flex;
  gap: 4px;
  justify-content: flex-end;
}

.nation-actions button {
  padding: 4px 7px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: 11px/1.2 Arial, sans-serif;
  cursor: pointer;
  white-space: nowrap;
}

.nation-actions button:hover:not(:disabled) {
  border-color: rgba(143, 255, 161, 0.75);
  background: rgba(143, 255, 161, 0.14);
}

.nation-actions button:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.diplomacy-log {
  display: grid;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.diplomacy-log > strong {
  color: #b7ffc1;
  font-size: 12px;
}

.diplomacy-log-entries {
  display: grid;
  gap: 3px;
  max-height: 160px;
  overflow-y: auto;
  padding-right: 4px;
  overflow-wrap: anywhere;
}

.diplomacy-log-entries small {
  display: block;
  line-height: 1.35;
}

small {
  color: #d3d9d2;
  font-size: 11px;
}

@media (max-width: 700px) {
  .diplomacy-window {
    top: 50px;
    right: 8px;
    width: calc(100vw - 16px);
    max-height: calc(100vh - 16px);
    padding: 10px;
  }
}
</style>
