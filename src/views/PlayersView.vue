<script setup>
import { ref, watch } from 'vue'
import PlayerForm from '../components/PlayerForm.vue'
import PlayerCard from '../components/PlayerCard.vue'

const players = ref(JSON.parse(localStorage.getItem('players') || '[]'))

const addPlayer = (player) => {
  players.value.push(player)
}


const deletePlayer = (id) => {
  players.value = players.value.filter(p => p.id !== id)
}


watch(players, (newVal) => {
  localStorage.setItem('players', JSON.stringify(newVal))
}, { deep: true })
</script>

<template>
  <div class="container mt-4">
    <h2 class="mb-4 text-center">Local Players</h2>
    <PlayerForm @add-player="addPlayer" />
    <div class="row mt-4">
      <PlayerCard
        v-for="p in players"
        :key="p.id"
        :player="p"
        @delete-player="deletePlayer"
      />
    </div>
  </div>
</template>