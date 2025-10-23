<script setup>
import { computed } from 'vue'
const props = defineProps(['player'])
const emit = defineEmits(['delete-player'])

const cardClass = computed(() => ({
  'border-success': props.player.rating >= 8,
  'border-secondary': props.player.rating < 8
}))
</script>

<template>
  <div class="col-md-4 mb-3">
    <div class="card h-100" :class="cardClass">
      <div class="card-body">
        <h5 class="card-title">{{ player.name }}</h5>
        <p class="card-text">Sport: {{ player.sport }}</p>
        <p>Rating: {{ player.rating }}</p>
        <button @click="$emit('delete-player', player.id)" class="btn btn-danger btn-sm">Delete</button>
      </div>
    </div>
  </div>
</template>