import { defineStore } from 'pinia' 
import { ref, computed } from 'vue' 
import * as authService from '@/services/auth.service' 
 
export const useAuthStore = defineStore('auth', () => { 
  const user = ref(null) 
  const accessToken = ref(null) 
  const refreshToken = ref(null) 
  const isAuthenticated = ref(false) 
 
  const setAuth = (data) => {   user.value = data.user 
    accessToken.value = data.accessToken 
    refreshToken.value = data.refreshToken 
    isAuthenticated.value = true 
 
    localStorage.setItem('user', JSON.stringify(data.user)) 
    localStorage.setItem('accessToken', data.accessToken) 
    localStorage.setItem('refreshToken', data.refreshToken) 
  } 
 
  const login = async (data) => { 
    const response = await authService.login(data) 
    setAuth(response) 
    return response 
  } 
 
  return { 
    user, 
    accessToken, 
    isAuthenticated, 
    login, 
    setAuth, 
  } 
})