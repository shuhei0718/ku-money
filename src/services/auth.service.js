import { axios } from '@/plugins/axios' 
 
export async function login(data) { 
  const response = await axios.post('/auth/login', data) 
  return response.data 
} 
 
export async function register(data) { 
  const response = await axios.post('/auth/register', data) 
  return response.data 
} 
 
export async function refreshToken(refreshToken) { 
  const response = await axios.post('/auth/refresh', { refreshToken }) 
  return response.data 
}