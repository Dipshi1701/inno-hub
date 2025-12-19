const isDevelopment = import.meta.env.DEV || window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'

const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL
  }

  return ''
}

export const API_BASE_URL = getApiBaseUrl()

export const config = {
  API_BASE_URL,
  isDevelopment,
  appName: 'Inno Hub'
}

