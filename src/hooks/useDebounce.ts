// src/hooks/useDebounce.ts
import { useSignal, useTask$ } from '@builder.io/qwik';

/**

 Custom Qwik hook to debounce a value.

 @param value The value to debounce

 @param delay Delay in milliseconds
 */
export function useDebounce(value: any, delay: number) {
    const debouncedValue = useSignal(value);

    useTask$((options: { track: (fn: () => any) => void; cleanup: (fn: () => void) => void }) => {
        const { track, cleanup } = options;

        track(() => value);

        const timeout = setTimeout(() => {
            debouncedValue.value = value;
        }, delay);

        cleanup(() => clearTimeout(timeout));

    });

    return debouncedValue;
}

