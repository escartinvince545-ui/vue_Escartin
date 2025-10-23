<script>
export default {
  data() {
    return {
      player: { id: Date.now(), name: '', sport: '', rating: 5 }
    }
  },
  methods: {
    submitForm() {
      if (!this.player.name) return alert('Player name is required!')
      this.$emit('add-player', { ...this.player })
      this.player = { id: Date.now(), name: '', sport: '', rating: 5 }
    }
  }
}
</script>

<template>
  <form @submit.prevent="submitForm" class="border p-3 rounded shadow-sm bg-light">
    <div class="mb-2">
      <input v-model="player.name" class="form-control" placeholder="Player Name" required />
    </div>
    <div class="mb-2">
      <input v-model="player.sport" class="form-control" placeholder="Sport (e.g., Basketball)" />
    </div>
    <div class="mb-2">
      <label>Rating (1–10):</label>
      <input type="number" v-model="player.rating" min="1" max="10" class="form-control" />
    </div>
    <button type="submit" class="btn btn-success w-100">Add Player</button>
  </form>
</template>