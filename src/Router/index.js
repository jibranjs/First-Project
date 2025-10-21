import { createMemoryHistory, createRouter } from 'vue-router'


import HeaderComponent from '@/Component/HeaderComponent.vue'

const routes = [
  { path: '/', component: HeaderComponent }
]

export const router = createRouter({
  history: createwebHistory(),
  routes,
})