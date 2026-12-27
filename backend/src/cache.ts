/**
 * Remembers one answer for a few seconds. Requests that arrive while it is being fetched share that one fetch,
 * so a rush of visitors costs the database a single query.
 */
export function createCache<T>(load: () => Promise<T>, ttlMs: number) {
    let current: { value: Promise<T>; expires: number } | undefined;

    return {
        get(): Promise<T> {
            if (current && current.expires > Date.now()) return current.value;
            const entry = { value: load(), expires: Date.now() + ttlMs };
            current = entry;
            // Never keep a failure.
            entry.value.catch(() => {
                if (current === entry) current = undefined;
            });
            return entry.value;
        },
        clear(): void {
            current = undefined;
        },
    };
}
