<template>
  <div class="controls-section diplomacy-panel">
    <strong>Политика · {{ playerNation.name }}</strong>

    <div
      v-for="nation in nations"
      :key="nation.id"
      class="nation-row"
    >
      <span class="nation-name" :style="{ color: nation.color }">
        {{ nation.name }}
      </span>
      <span class="nation-status" :class="`nation-status--${relationOf(nation.id)}`">
        {{ relationLabel(nation.id) }}
      </span>
      <span class="nation-actions">
        <button
          type="button"
          :disabled="relationOf(nation.id) === 'ally' || hasPending(nation.id)"
          @click="askAlliance(nation.id)"
        >
          Союз
        </button>
        <button
          type="button"
          :disabled="relationOf(nation.id) === 'war'"
          @click="declareRivalry(nation.id)"
        >
          Соперничество
        </button>
      </span>
    </div>

    <small v-if="pendingForPlayer.length">
      Ожидают ответа: {{ pendingForPlayer.length }}
    </small>

    <div v-if="recentMessages.length" class="diplomacy-log">
      <small v-for="(message, index) in recentMessages" :key="index">
        {{ message }}
      </small>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useNations } from '@/composables/useNations'
import { useAllianceAI } from '@/composables/useAllianceAI'
import {
  NATIONS,
  RELATION_LABELS,
  declareWar,
  ensureNationsState,
  getRelation,
  otherNations,
  requestAlliance
} from '@/store/game/nations'

const store = useStore()
useNations(store)
useAllianceAI(store)

const playerGroup = computed(() => store.state.game.activeGroup || 1)
const playerNation = computed(() => NATIONS[playerGroup.value] || NATIONS[1])
const nations = computed(() => otherNations(playerGroup.value))

const diplomacy = computed(() => ensureNationsState(store.state.game))
const pendingForPlayer = computed(() =>
  (diplomacy.value.pendingAlliance || []).filter(
    request => request.from === playerGroup.value
  )
)
const recentMessages = computed(() =>
  (diplomacy.value.messages || []).slice(-5)
)

const relationOf = (nationId) =>
  getRelation(store.state.game, playerGroup.value, nationId)

const relationLabel = (nationId) =>
  RELATION_LABELS[relationOf(nationId)] || relationOf(nationId)

const hasPending = (nationId) =>
  (diplomacy.value.pendingAlliance || []).some(
    request => request.from === playerGroup.value && request.to === nationId
  )

const askAlliance = (nationId) => {
  requestAlliance(store.state.game, playerGroup.value, nationId)
}

const declareRivalry = (nationId) => {
  // Выбор соперничества сразу объявляет войну, без подтверждения.
  declareWar(store.state.game, playerGroup.value, nationId)
}
</script>

<style scoped>
.diplomacy-panel {
  display: grid;
  gap: 6px;
}

.nation-row {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}

.nation-name {
  font-weight: 600;
}

.nation-status {
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 10px;
  background: rgba(255, 255, 255, 0.1);
}

.nation-status--war { color: #ff9a94; }
.nation-status--ally { color: #9dffa8; }
.nation-status--neutral { color: #ffe08a; }

.nation-actions {
  display: flex;
  gap: 4px;
}

.nation-actions button {
  font-size: 11px;
  padding: 3px 6px;
}

.diplomacy-log {
  display: grid;
  gap: 2px;
  max-height: 96px;
  overflow-y: auto;
}
</style>