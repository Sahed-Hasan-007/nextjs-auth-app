import { loginSchema, registerSchema } from './validationSchemas';
import type { LoginFormData, RegisterFormData } from '@/types/auth.types';

/**
 * Validates login form data
 */
export const validateLoginData = (data: LoginFormData) => {
    try {
        const validatedData = loginSchema.parse(data);
        return { success: true, data: validatedData, errors: null };
    } catch (error: any) {
        const errors: { [key: string]: string } = {};
        error.errors?.forEach((err: any) => {
            if (err.path) {
                errors[err.path[0]] = err.message;
            }
        });
        return { success: false, data: null, errors };
    }
};

/**
 * Validates registration form data
 */
export const validateRegisterData = (data: RegisterFormData) => {
    try {
        const validatedData = registerSchema.parse(data);
        return { success: true, data: validatedData, errors: null };
    } catch (error: any) {
        const errors: { [key: string]: string } = {};
        error.errors?.forEach((err: any) => {
            if (err.path) {
                errors[err.path[0]] = err.message;
            }
        });
        return { success: false, data: null, errors };
    }
};

/**
 * Validates individual field
 */
export const validateField = (
    fieldName: string,
    value: string,
    schema: typeof loginSchema | typeof registerSchema
) => {
    try {
        const fieldSchema = schema.shape[fieldName as keyof typeof schema.shape];
        if (fieldSchema) {
            fieldSchema.parse(value);
            return { isValid: true, error: null };
        }
        return { isValid: true, error: null };
    } catch (error: any) {
        return { isValid: false, error: error.errors?.[0]?.message || 'Invalid field' };
    }
};