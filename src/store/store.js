import { reactive } from 'vue'
import { api } from '../services/api'

const saved = localStorage.getItem('alphaone_user')
const savedPermissions = localStorage.getItem('alphaone_permissions')

const state = reactive({
  user: saved ? JSON.parse(saved) : null,
  permissions: savedPermissions ? JSON.parse(savedPermissions) : null
})

export default {
  state,
  
  async login(username, password) {
    try {
      const response = await api.login(username, password)
      
      if (response.success && response.user) {
        state.user = response.user
        localStorage.setItem('alphaone_user', JSON.stringify(response.user))
        
        // Always try to load permissions after login
        const permResponse = await api.getPermissions(response.user.role)
        if (permResponse && permResponse.success) {
          state.permissions = {
            routes: permResponse.routes || [],
            tags: permResponse.tags || []
          }
          localStorage.setItem('alphaone_permissions', JSON.stringify(state.permissions))
        } else {
          // If permissions failed, try to load from static data as fallback
          this.loadPermissions()
        }
        
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  },
  
  logout() {
    state.user = null
    state.permissions = null
    localStorage.removeItem('alphaone_user')
    localStorage.removeItem('alphaone_permissions')
  },
  
  canAccess(routeName) {
    if (!state.user || !state.permissions) {
      if (state.user && !state.permissions) {
        this.loadPermissions()
      }
      return false
    }
    return state.permissions.routes.includes(routeName)
  },
  
  visibleTags() {
    if (!state.user || !state.permissions) {
      if (state.user && !state.permissions) {
        this.loadPermissions()
      }
      return []
    }
    return state.permissions.tags
  },
  
  async loadPermissions() {
    if (!state.user) return
    
    try {
      const response = await api.getPermissions(state.user.role)
      if (response && response.success) {
        state.permissions = {
          routes: response.routes || [],
          tags: response.tags || []
        }
        localStorage.setItem('alphaone_permissions', JSON.stringify(state.permissions))
      }
    } catch (error) {
      console.error('Failed to load permissions:', error)
      // If API fails, permissions should already be loaded from static data in api.js
    }
  },
  
  init() {
    if (state.user && !state.permissions) {
      this.loadPermissions()
    }
  }
}

