import axios from 'axios' 
const instance = axios.create({ 
baseURL: import.meta.env.VITE_BASE_URL || 
'http://localhost:3000/api', 
headers: { 'Content-Type': 'application/json' }, 
}) 
// Request interceptor - Add token 
instance.interceptors.request.use((config) => { 
const token = localStorage.getItem('accessToken') 
if (token) { 
config.headers.Authorization = `Bearer ${token}` 
} 
return config 
}) 
// Response interceptor - Handle token refresh 
instance.interceptors.response.use( 
(response) => response, 
async (error) => { 
if (error.response?.status === 401 && !error.config._retry) {      // Refresh token logic 
    } 
    return Promise.reject(error) 
  } 
) 
 
export { instance as axios }