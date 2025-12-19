import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import routes, { applyGuards } from './router'
import store from './store/store'
import './assets/tailwind.css'


import { DB, PERM } from './data/db'

console.assert(Array.isArray(DB.tools) && DB.tools.length > 0, 'DB.tools should be a non-empty array')
console.assert(PERM['Manager'].routes.includes('Compliance'), 'Manager should include Compliance (read-only)')
console.assert(Object.keys(PERM).every(k => PERM[k].routes && PERM[k].tags), 'Each role must define routes and tags')

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

applyGuards(router)

// Initialize store (loads permissions if user is already logged in)
store.init()

createApp(App).use(router).mount('#app')
