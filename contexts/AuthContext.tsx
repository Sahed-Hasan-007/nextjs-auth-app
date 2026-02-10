'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import type { AuthContextType, User, RegisterFormData } from '@/types/auth.types';
import { loginApi, logoutApi, registerApi } from '@/lib/api/authApi';
import { saveAuthData, clearAuthData, getStoredUser, getAuthToken } from '@/lib/utils/helpers';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Initialize auth state from localStorage
    useEffect(() => {
        const initializeAuth = () => {
            const storedToken = getAuthToken();
            const storedUser = getStoredUser();

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(storedUser);
            }

            setIsLoading(false);
        };

        initializeAuth();
    }, []);

    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await loginApi({ email, password });

            if (response.success && response.data) {
                const { user, token } = response.data;
                setUser(user);
                setToken(token);
                saveAuthData(token, user);
            } else {
                throw new Error(response.message || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (data: RegisterFormData) => {
        setIsLoading(true);
        try {
            const response = await registerApi(data);

            if (response.success && response.data) {
                const { user, token } = response.data;
                setUser(user);
                setToken(token);
                saveAuthData(token, user);
            } else {
                throw new Error(response.message || 'Registration failed');
            }
        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    const logout = async () => {
        setIsLoading(true);
        try {
            await logoutApi();
            setUser(null);
            setToken(null);
            clearAuthData();
            router.push('/login');
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const value: AuthContextType = {
        user,
        token,
        login,
        register,
        logout,
        isLoading,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
};