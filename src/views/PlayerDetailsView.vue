<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const playerId = route.params.id
</script>

<template>
  <div class="container mt-5 text-center">
    <h2>Player Details (ID: {{ playerId }})</h2>
    <router-link to="/players" class="btn btn-secondary mt-3">Back to Players</router-link>
  </div>
</template>
