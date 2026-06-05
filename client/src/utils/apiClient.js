import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const apiClient  = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json'},
});

// Inyecta el token en cada request
apliClient.interceptors.request.use((config) => {
    const token = localStorage.getItem('sweet_medical_token');
    if (token) {
        config.headers.authorization = `Bearer ${token}`;
    }
    return config;
})

// Si el back responde un 401 --> Logout y redireccion al login
apiClient.interceptos.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401){
            localStorage.removeItem('sweet_medical_token');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    });

export default apiClient;