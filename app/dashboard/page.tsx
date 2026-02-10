'use client';

import React from 'react';
import { useRequireAuth } from '@/hooks/useAuth';
import { useAuthContext } from '@/contexts/AuthContext';
import Button from '@/components/ui/Button';

export default function DashboardPage() {
    const { user, isLoading } = useRequireAuth();
    const { logout } = useAuthContext();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <nav className="bg-white shadow-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
                        </div>
                        <div className="flex items-center gap-4">
              <span className="text-sm text-gray-700">
                Welcome, <span className="font-semibold">{user?.name}</span>
              </span>
                            <Button onClick={logout} variant="outline" size="sm">
                                Logout
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">
                    <div className="bg-white rounded-lg shadow p-6">
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">
                            Welcome to Your Dashboard
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                            <div className="border border-gray-200 rounded-lg p-4">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Profile Information</h3>
                                <dl className="space-y-2">
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Name</dt>
                                        <dd className="text-sm text-gray-900">{user?.name}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Email</dt>
                                        <dd className="text-sm text-gray-900">{user?.email}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Phone</dt>
                                        <dd className="text-sm text-gray-900">{user?.phone}</dd>
                                    </div>
                                    <div>
                                        <dt className="text-sm font-medium text-gray-500">Member Since</dt>
                                        <dd className="text-sm text-gray-900">
                                            {user?.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                                        </dd>
                                    </div>
                                </dl>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Actions</h3>
                                <div className="space-y-2">
                                    <Button fullWidth variant="primary" size="sm">
                                        Edit Profile
                                    </Button>
                                    <Button fullWidth variant="outline" size="sm">
                                        Change Password
                                    </Button>
                                    <Button fullWidth variant="outline" size="sm">
                                        Account Settings
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                            <p className="text-sm text-blue-800">
                                <strong>Note:</strong> This is a demo dashboard. The authentication is using dummy APIs.
                                Connect your Laravel backend by updating the API URL in the <code className="bg-blue-100 px-1 py-0.5 rounded">.env.local</code> file.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}