import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PlayersView from '../views/PlayersView.vue'
import PlayerDetailsView from '../views/PlayerDetailsView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/players', component: PlayersView },
  { path: '/player/:id', component: PlayerDetailsView, props: true }
]

export default createRouter({
  history: createWebHistory(),
  routes
})
