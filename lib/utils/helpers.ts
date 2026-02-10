/**
 * Format error messages from API
 */
export const formatApiErrors = (errors?: { [key: string]: string[] }): { [key: string]: string } => {
    if (!errors) return {};

    const formattedErrors: { [key: string]: string } = {};
    Object.keys(errors).forEach((key) => {
        formattedErrors[key] = errors[key][0]; // Take first error message
    });

    return formattedErrors;
};

/**
 * Save auth data to localStorage
 */
export const saveAuthData = (token: string, user: any) => {
    if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', token);
        localStorage.setItem('user', JSON.stringify(user));
    }
};

/**
 * Clear auth data from localStorage
 */
export const clearAuthData = () => {
    if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    }
};

/**
 * Get auth token from localStorage
 */
export const getAuthToken = (): string | null => {
    if (typeof window !== 'undefined') {
        return localStorage.getItem('auth_token');
    }
    return null;
};

/**
 * Get user from localStorage
 */
export const getStoredUser = () => {
    if (typeof window !== 'undefined') {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    }
    return null;
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
    return !!getAuthToken();
};

/**
 * Format phone number
 */
export const formatPhoneNumber = (phone: string): string => {
    const cleaned = phone.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
        return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return phone;
};

/**
 * Debounce function for validation
 */
export const debounce = <T extends (...args: any[]) => any>(
    func: T,
    wait: number
): ((...args: Parameters<T>) => void) => {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
    };
};