import axios from 'axios';
import type { LoginFormData, RegisterFormData, AuthResponse } from '@/types/auth.types';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
    timeout: 10000,
});

// Add request interceptor to include token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add response interceptor for error handling
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Handle unauthorized access
            localStorage.removeItem('auth_token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

/**
 * Login API call (Dummy for now)
 */
export const loginApi = async (credentials: LoginFormData): Promise<AuthResponse> => {
    try {
        // TODO: Replace with actual API call when Laravel backend is ready
        // const response = await api.post('/auth/login', credentials);
        // return response.data;

        // Dummy response for testing
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Login successful',
                    data: {
                        user: {
                            id: 1,
                            name: 'John Doe',
                            email: credentials.email,
                            phone: '+1234567890',
                            created_at: new Date().toISOString(),
                            updated_at: new Date().toISOString(),
                        },
                        token: 'dummy_token_123456789',
                    },
                });
            }, 1000);
        });
    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'Login failed',
            errors: error.response?.data?.errors,
        };
    }
};

/**
 * Register API call (Dummy for now)
 */
export const registerApi = async (userData: RegisterFormData): Promise<AuthResponse> => {
    try {
        // TODO: Replace with actual API call when Laravel backend is ready
        // const response = await api.post('/auth/register', userData);
        // return response.data;

        // Dummy response for testing
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    success: true,
                    message: 'Registration successful',
                    data: {
                        user: {
                            id: 1,
                            name: userData.name,
                            email: userData.email,
                            phone: userData.phone,
                            created_at: new Date().toISOString(),
                            updated_at: new Date().toISOString(),
                        },
                        token: 'dummy_token_987654321',
                    },
                });
            }, 1500);
        });
    } catch (error: any) {
        return {
            success: false,
            message: error.response?.data?.message || 'Registration failed',
            errors: error.response?.data?.errors,
        };
    }
};

/**
 * Logout API call
 */
export const logoutApi = async (): Promise<void> => {
    try {
        // TODO: Replace with actual API call when Laravel backend is ready
        // await api.post('/auth/logout');

        // Clean up local storage
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    } catch (error) {
        console.error('Logout error:', error);
    }
};

/**
 * Get current user
 */
export const getCurrentUser = async () => {
    try {
        // TODO: Replace with actual API call when Laravel backend is ready
        // const response = await api.get('/auth/user');
        // return response.data;

        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error('Get user error:', error);
        return null;
    }
};

export default api;