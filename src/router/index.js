import { createRouter, createWebHistory } from 'vue-router'
import PersonajesView from '@/views/PersonajesView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path:'/', component: PersonajesView}
  ],
})

export default router
