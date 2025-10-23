<script setup>
import { ref, onMounted } from 'vue'

const playerImage = ref('')

onMounted(async () => {
  const res = await fetch('https://randomuser.me/api/?nat=ph')
  const data = await res.json()
  playerImage.value = data.results[0].picture.large
})
</script>

<template>
  <div class="container text-center mt-5">
    <h1 class="mb-4"> PinoyPlayerStats</h1>
    <p class="lead">Manage your local player profiles easily.</p>
    <img :src="playerImage" alt="Player" class="rounded-circle shadow mb-3" width="150">
    <router-link to="/players" class="btn btn-primary mt-3">View Players</router-link>
  </div>
</template>
