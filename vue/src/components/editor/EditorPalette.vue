<template>
  <section class="editor-palette">
    <div class="palette-group">
      <strong>Местность</strong>
      <button
        v-for="tool in terrainTools"
        :key="tool.value"
        type="button"
        :class="{ active: state.tool === tool.value }"
        @click="selectTool(tool.value)"
      >{{ tool.label }}</button>
    </div>

    <div class="palette-group">
      <strong>Нация</strong>
      <select v-model.number="state.nationId">
        <option v-for="nation in nations" :key="nation.id" :value="nation.id">
          {{ nation.name }}
        </option>
      </select>
    </div>

    <div class="palette-group">
      <strong>Персонажи</strong>
      <button
        type="button"
        :class="{ active: state.tool === 'unit' }"
        @click="selectTool('unit')"
      >Персонаж</button>
      <select v-model="state.unitRole">
        <option v-for="role in unitRoles" :key="role.value" :value="role.value">
          {{ role.label }}
        </option>
      </select>
    </div>

    <div class="palette-group">
      <strong>Здания</strong>
      <button
        type="button"
        :class="{ active: state.tool === 'building' }"
        @click="selectTool('building')"
      >Здание</button>
      <select v-model="state.buildingType">
        <option v-for="type in buildingTypes" :key="type.value" :value="type.value">
          {{ type.label }}
        </option>
      </select>
    </div>

    <div class="palette-group">
      <strong>Объекты ресурсов</strong>
      <button
        v-for="tool in resourceTools"
        :key="tool.value"
        type="button"
        :class="{ active: state.tool === tool.value }"
        @click="selectTool(tool.value)"
      >{{ tool.label }}</button>
    </div>

    <div class="palette-group resources-setup">
      <strong>Начальные ресурсы</strong>
      <div
        v-for="nation in nations"
        :key="nation.id"
        class="resource-side"
      >
        <span class="side" :class="`side--${nation.id}`">{{ nation.name }}</span>
        <label v-for="type in resourceTypes" :key="`${nation.id}-${type}`">
          {{ RESOURCE_TYPES[type].name }}
          <input
            type="number"
            min="0"
            :value="state.resources[nation.id][type]"
            @input="setResource(nation.id, type, $event.target.value)"
          >
        </label>
      </div>
    </div>

    <small>ЛКМ - разместить объект, ПКМ - удалить</small>
  </section>
</template>

<script setup>
import { useMapEditor } from '@/composables/useMapEditor'
import { UNIT_ROLES } from '@/store/game/units'
import { NATIONS } from '@/store/game/nations'
import { RESOURCE_TYPES } from '@/store/game/resources'

const { state, setResource } = useMapEditor()

const selectTool = (tool) => (state.tool = tool)

const resourceTypes = Object.keys(RESOURCE_TYPES)

const nations = Object.values(NATIONS)

const terrainTools = [
  { value: 'land', label: 'Трава' },
  { value: 'water', label: 'Вода' }
]

const unitRoles = ['melee', 'ranged', 'worker'].map(value => ({
  value,
  label: UNIT_ROLES[value].roleName
}))

const buildingTypes = [
  { value: 'barracks', label: 'Казарма' },
  { value: 'outpost', label: 'Пост' },
  { value: 'storage', label: 'Склад' },
  { value: 'market', label: 'Рынок' }
]

const resourceTools = [
  { value: 'resource-forest', label: `${RESOURCE_TYPES.wood.icon} Лес` },
  { value: 'resource-stone', label: `${RESOURCE_TYPES.stone.icon} Камень` },
  { value: 'resource-ore', label: `${RESOURCE_TYPES.ore.icon} Руда` },
  { value: 'resource-gold', label: `${RESOURCE_TYPES.gold.icon} Золото` }
]
</script>

<style scoped lang="scss">
.editor-palette {
  display: grid;
  gap: 10px;
  padding: 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 10px;
  background: rgba(24, 35, 29, 0.85);
}

.palette-group {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.palette-group strong {
  min-width: 110px;
  color: #b7ffc1;
  font-size: 12px;
}

.editor-palette button.active {
  border-color: #72ff72;
  background: rgba(114, 255, 114, 0.16);
  color: #f5f8f5;
}

.editor-palette select,
.editor-palette input {
  padding: 4px 6px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: #f5f8f5;
  font: inherit;
}

.editor-palette select option {
  color: #000;
  background: #fff;
}

.resources-setup {
  flex-direction: column;
  align-items: flex-start;
}

.resource-side {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.resource-side label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
}

.resource-side input {
  width: 64px;
}

.side {
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 11px;
}

.side--1 {
  background: rgba(79, 124, 255, 0.35);
}

.side--2 {
  background: rgba(255, 91, 84, 0.35);
}

.side--3 {
  background: rgba(242, 201, 76, 0.35);
}
</style>