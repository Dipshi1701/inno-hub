import { API_BASE_URL } from '../config/env.js'
import { DB, PERM } from '../data/db.js'

/**
 * API Service with Static Data Fallback
 * 
 * This service automatically falls back to static data from db.js when:
 * - API_BASE_URL is not configured
 * - Backend is unavailable or unreachable
 * - API requests fail
 * 
 * This allows the frontend to work completely standalone without a backend.
 * All roles and permissions are defined in src/data/db.js
 */

// Check if backend is available
let backendAvailable = null
async function checkBackendAvailability() {
  if (backendAvailable !== null) return backendAvailable
  
  if (!API_BASE_URL) {
    backendAvailable = false
    return false
  }
  
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 2000) // 2 second timeout
    
    const response = await fetch(`${API_BASE_URL}/api/health`, {
      method: 'GET',
      signal: controller.signal
    })
    
    clearTimeout(timeoutId)
    backendAvailable = response.ok
    return backendAvailable
  } catch (error) {
    backendAvailable = false
    return false
  }
}

async function request(endpoint, options = {}) {
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  const url = API_BASE_URL ? `${API_BASE_URL}${cleanEndpoint}` : cleanEndpoint
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    },
    ...options
  }
  
  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body)
  }
  
  try {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout
    
    const response = await fetch(url, { ...config, signal: controller.signal })
    clearTimeout(timeoutId)
    
    const data = await response.json()
    
    if (!response.ok) {
      throw new Error(data.detail || data.error || 'Request failed')
    }
    
    return data
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Request timeout')
    }
    throw new Error(error.message || 'Network error')
  }
}

export const api = {
  async login(username, password) {
    const isBackendAvailable = await checkBackendAvailability()
    
    if (!isBackendAvailable) {
      // Fallback to static DB
      const user = DB.users.find(u => u.username === username && u.password === password)
      
      if (user) {
        return {
          success: true,
          user: {
            id: user.username,
            username: user.username,
            name: user.name,
            role: user.role
          }
        }
      } else {
        return {
          success: false,
          error: 'Invalid credentials'
        }
      }
    }
    
    try {
      return await request('/api/login', {
        method: 'POST',
        body: { username, password }
      })
    } catch (error) {
      // Fallback to static DB on error
      const user = DB.users.find(u => u.username === username && u.password === password)
      
      if (user) {
        return {
          success: true,
          user: {
            id: user.username,
            username: user.username,
            name: user.name,
            role: user.role
          }
        }
      } else {
        return {
          success: false,
          error: error.message || 'Invalid credentials'
        }
      }
    }
  },
  
  async getPermissions(role) {
    const isBackendAvailable = await checkBackendAvailability()
    
    if (!isBackendAvailable || !role) {
      // Fallback to static PERM
      const permissions = PERM[role]
      
      if (permissions) {
        return {
          success: true,
          routes: permissions.routes,
          tags: permissions.tags
        }
      } else {
        return {
          success: false,
          error: 'Role not found'
        }
      }
    }
    
    try {
      return await request(`/api/permissions?role=${encodeURIComponent(role)}`, {
        method: 'GET'
      })
    } catch (error) {
      // Fallback to static PERM on error
      const permissions = PERM[role]
      
      if (permissions) {
        return {
          success: true,
          routes: permissions.routes,
          tags: permissions.tags
        }
      } else {
        return {
          success: false,
          error: error.message || 'Role not found'
        }
      }
    }
  },
  
  async getUser(id) {
    const isBackendAvailable = await checkBackendAvailability()
    
    if (!isBackendAvailable || !id) {
      // Fallback to static DB
      const user = DB.users.find(u => u.username === id || u.id === id)
      
      if (user) {
        return {
          success: true,
          user: {
            id: user.username,
            username: user.username,
            name: user.name,
            role: user.role
          }
        }
      } else {
        return {
          success: false,
          error: 'User not found'
        }
      }
    }
    
    try {
      return await request(`/api/user?id=${id}`, {
        method: 'GET'
      })
    } catch (error) {
      // Fallback to static DB on error
      const user = DB.users.find(u => u.username === id || u.id === id)
      
      if (user) {
        return {
          success: true,
          user: {
            id: user.username,
            username: user.username,
            name: user.name,
            role: user.role
          }
        }
      } else {
        return {
          success: false,
          error: error.message || 'User not found'
        }
      }
    }
  }
}

