<template>
  <section class="editor-actions">
    <label class="field">
      <span class="field-label">Название сценария</span>
      <input v-model="state.name" type="text" maxlength="40">
    </label>
    <button type="button" @click="save">Сохранить</button>

    <label class="field">
      <span class="field-label">Загрузить</span>
      <select v-model="selectedName">
        <option value="">Выберите...</option>
        <option
          v-for="scenario in saved"
          :key="scenario.name"
          :value="scenario.name"
        >{{ scenario.name }}</option>
      </select>
    </label>
    <button type="button" :disabled="!selectedScenario" @click="load">Загрузить</button>
    <button type="button" :disabled="!selectedScenario" @click="remove">Удалить</button>

    <button type="button" class="launch" @click="launch">
      Сохранить и запустить в игре
    </button>

    <small v-if="message">{{ message }}</small>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'
import { useMapEditor } from '@/composables/useMapEditor'
import { buildScenarioState, deleteScenario, listSavedScenarios, saveScenario } from '@/store/scenarios'

const store = useStore()
const router = useRouter()
const { state, serialize, loadScenario } = useMapEditor()

const saved = ref([])
const selectedName = ref('')
const message = ref('')

const selectedScenario = computed(() =>
  saved.value.find((item) => item.name === selectedName.value))

const notify = (text) => (message.value = text)

const refresh = () => {
  saved.value = listSavedScenarios()
}

const persist = () => {
  const scenario = serialize()
  saved.value = saveScenario(scenario)
  selectedName.value = scenario.name
  return scenario
}

const save = () => {
  const scenario = persist()
  notify(`Сценарий «${scenario.name}» сохранен`)
}

const load = () => {
  const scenario = selectedScenario.value

  if (!scenario)
    return

  loadScenario(scenario)
  notify(`Сценарий «${scenario.name}» загружен`)
}

const remove = () => {
  const scenario = selectedScenario.value

  if (!scenario)
    return

  saved.value = deleteScenario(scenario.name)
  selectedName.value = ''
  notify(`Сценарий «${scenario.name}» удален`)
}

const launch = () => {
  const scenario = persist()
  store.commit('events/enqueue', {
    type: 'scenario',
    scenarioState: buildScenarioState(scenario)
  })
  notify('Запуск сценария...')
  router.push('/game')
}

onMounted(refresh)
</script>

<style scoped>
.editor-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 20px 10px 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  background: rgba(24, 35, 29, 0.85);
}

.editor-actions .field {
  position: relative;
  display: inline-flex;
  font-size: 11px;
  color: #b7ffc1;
}

.editor-actions .field-label {
  position: absolute;
  left: 0;
  bottom: 100%;
  margin-bottom: 3px;
  white-space: nowrap;
}

.editor-actions input,
.editor-actions select {
  padding: 5px 7px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: inherit;
}

.editor-actions select option {
  color: #000;
  background: #fff;
}

.editor-actions .launch {
  border-color: rgba(114, 255, 114, 0.7);
  background: rgba(114, 255, 114, 0.16);
}
</style>