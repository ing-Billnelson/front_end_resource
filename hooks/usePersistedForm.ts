import { useEffect, useRef } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';

/**
 * Persiste les valeurs d'un formulaire react-hook-form dans sessionStorage.
 * Les données sont restaurées au montage et effacées après soumission réussie.
 *
 * Usage:
 *   const { clearPersisted } = usePersistedForm('create-client', form)
 *   // dans onSubmit : await save(); clearPersisted(); form.reset();
 */
export function usePersistedForm<T extends FieldValues>(
    key: string,
    form: UseFormReturn<T>
): { clearPersisted: () => void } {
    const { watch, reset } = form;
    const storageKey = `form:${key}`;
    const initialized = useRef(false);

    // Restore saved values on mount (once)
    useEffect(() => {
        if (initialized.current) return;
        initialized.current = true;
        try {
            const raw = sessionStorage.getItem(storageKey);
            if (raw) {
                const saved = JSON.parse(raw);
                reset(saved, { keepDefaultValues: true });
            }
        } catch {}
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Save on every change
    useEffect(() => {
        const sub = watch((values) => {
            try {
                const hasAnyValue = Object.values(values).some(
                    v => v !== undefined && v !== null && v !== ''
                );
                if (hasAnyValue) {
                    sessionStorage.setItem(storageKey, JSON.stringify(values));
                }
            } catch {}
        });
        return () => sub.unsubscribe();
    }, [watch, storageKey]);

    const clearPersisted = () => {
        try { sessionStorage.removeItem(storageKey); } catch {}
    };

    return { clearPersisted };
}
