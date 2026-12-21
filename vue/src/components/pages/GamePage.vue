<template>
  <div class="game-page">
    <GameField />
    <!-- [Mironov] Start — панель сохранений и статистика сеанса -->
    <SaveLoadPanel />
    <SessionStats />
    <!-- [Mironov] End -->
  </div>
</template>

<script setup lang="ts">
import GameField from '@/components/game/GameField.vue'
// [Mironov] Start
import SaveLoadPanel from '@/components/game/SaveLoadPanel.vue'
import SessionStats from '@/components/game/SessionStats.vue'
// [Mironov] End
</script>

<style scoped lang="scss">
.game-page {
  width: 100vw;
  height: 100vh;
  overflow: hidden;
}
</style>
