import { ref } from 'vue' 
import { useRouter } from 'vue-router' 
import { useAuthStore } from '@/stores/auth' 
 
export function useAuth() { 
  const router = useRouter() 
  const authStore = useAuthStore() 
  const isLoading = ref(false) 
 
  const handleLogin = async (form) => { 
    isLoading.value = true 
    try { 
      await authStore.login(form) 
      router.push('/app/dashboard') 
    } catch (error) { 
      console.error('Login error:', error) 
    } finally { 
isLoading.value = false 
} 
} 
return { isLoading, handleLogin } 
}