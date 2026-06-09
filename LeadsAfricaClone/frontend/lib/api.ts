import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const apiClient = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests if available
apiClient.interceptors.request.use((config) => {
    if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    return config;
});

export const authAPI = {
    register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
        apiClient.post('/api/auth/register', data),
    login: (data: { email: string; password: string }) =>
        apiClient.post('/api/auth/login', data),
};

export const userAPI = {
    getProfile: (id: string) => apiClient.get(`/api/users/${id}`),
    getEarnings: (id: string) => apiClient.get(`/api/users/${id}/earnings`),
};

export const taskAPI = {
    getTasks: () => apiClient.get('/api/tasks'),
    completeTask: (taskId: string, userId: string) =>
        apiClient.post(`/api/tasks/${taskId}/complete`, { userId }),
};

export default apiClient;
