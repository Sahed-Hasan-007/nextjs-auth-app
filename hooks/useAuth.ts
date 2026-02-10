'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getAuthToken, getStoredUser } from '@/lib/utils/helpers';
import type { User } from '@/types/auth.types';

interface UseAuthReturn {
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

/**
 * Custom hook to check authentication status
 * Can be used in individual components without Context
 */
export const useAuth = (requireAuth: boolean = false): UseAuthReturn => {
    const [user, setUser] = useState<User | null>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkAuth = () => {
            const storedToken = getAuthToken();
            const storedUser = getStoredUser();

            setToken(storedToken);
            setUser(storedUser);

            if (requireAuth && !storedToken) {
                router.push('/login');
            }

            setIsLoading(false);
        };

        checkAuth();
    }, [requireAuth, router]);

    return {
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
    };
};

/**
 * Hook to protect routes that require authentication
 */
export const useRequireAuth = () => {
    return useAuth(true);
};

/**
 * Hook to redirect authenticated users (for login/register pages)
 */
export const useRedirectIfAuthenticated = (redirectTo: string = '/dashboard') => {
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const checkAndRedirect = () => {
            const token = getAuthToken();

            if (token) {
                router.push(redirectTo);
            } else {
                setIsChecking(false);
            }
        };

        checkAndRedirect();
    }, [router, redirectTo]);

    return { isChecking };
};