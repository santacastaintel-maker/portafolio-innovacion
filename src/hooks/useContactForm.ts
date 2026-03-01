import React, { useState, useCallback } from 'react';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface FormValues {
    name: string;
    email: string;
    message: string;
}

export interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

// ─── Validators ───────────────────────────────────────────────────────────────

const VALIDATORS: Record<keyof FormValues, (value: string) => string | undefined> = {
    name: (v) => {
        if (!v.trim()) return 'El nombre es obligatorio.';
        if (v.trim().length < 2) return 'El nombre debe tener al menos 2 caracteres.';
    },
    email: (v) => {
        if (!v.trim()) return 'El correo electrónico es obligatorio.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'Ingresa un correo electrónico válido.';
    },
    message: (v) => {
        if (!v.trim()) return 'El mensaje no puede estar vacío.';
        if (v.trim().length < 10) return 'El mensaje debe tener al menos 10 caracteres.';
    },
};

function validateField(field: keyof FormValues, value: string): string | undefined {
    return VALIDATORS[field](value);
}

function validateAll(values: FormValues): FormErrors {
    const errors: FormErrors = {};
    (Object.keys(values) as (keyof FormValues)[]).forEach((key) => {
        const error = validateField(key, values[key]);
        if (error) errors[key] = error;
    });
    return errors;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

const INITIAL_VALUES: FormValues = { name: '', email: '', message: '' };

/**
 * Manages contact form state, real-time validation, and submission.
 * Ready to connect to a Supabase Edge Function via VITE_CONTACT_ENDPOINT env var.
 */
export function useContactForm() {
    const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
    const [errors, setErrors] = useState<FormErrors>({});
    // Track which fields have been touched to avoid showing errors before interaction
    const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
    const [status, setStatus] = useState<FormStatus>('idle');

    const handleChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        const field = name as keyof FormValues;

        setValues((prev) => ({ ...prev, [field]: value }));

        // Validate in real-time only for touched fields
        if (touched[field]) {
            const error = validateField(field, value);
            setErrors((prev) => ({ ...prev, [field]: error }));
        }
    }, [touched]);

    const handleBlur = useCallback((
        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        const field = name as keyof FormValues;

        setTouched((prev) => ({ ...prev, [field]: true }));
        const error = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: error }));
    }, []);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();

        // Mark all fields as touched and validate
        setTouched({ name: true, email: true, message: true });
        const validationErrors = validateAll(values);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) return;

        setStatus('submitting');

        try {
            const { supabase } = await import('../lib/supabase');

            const { error } = await supabase
                .from('messages')
                .insert([
                    {
                        name: values.name.trim(),
                        email: values.email.trim().toLowerCase(),
                        message: values.message.trim(),
                    },
                ]);

            if (error) throw error;

            setStatus('success');
            setValues(INITIAL_VALUES);
            setTouched({});
            setErrors({});
        } catch (err) {
            console.error('[useContactForm] Submission failed:', err);
            setStatus('error');
        }
    }, [values]);

    const resetStatus = useCallback(() => setStatus('idle'), []);

    return {
        values,
        errors,
        touched,
        status,
        handleChange,
        handleBlur,
        handleSubmit,
        resetStatus,
    };
}
