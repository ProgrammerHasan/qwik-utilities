import { useStore } from "@builder.io/qwik";

export function useLocalStorage<T>(key: string, initialValue: T) {
    const state = useStore({ value: initialValue });

    const saved = localStorage.getItem(key);
    if (saved !== null) {
        state.value = JSON.parse(saved);
    }

    const setValue = (val: T) => {
        state.value = val;
        localStorage.setItem(key, JSON.stringify(val));
    };

    return [state, setValue] as const;
}
