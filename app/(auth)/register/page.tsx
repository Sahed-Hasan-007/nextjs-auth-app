'use client';

import React from 'react';
import RegisterForm from '@/components/auth/RegisterForm';
import { useRedirectIfAuthenticated } from '@/hooks/useAuth';

export default function RegisterPage() {
    const { isChecking } = useRedirectIfAuthenticated();

    if (isChecking) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <RegisterForm />
        </div>
    );
}