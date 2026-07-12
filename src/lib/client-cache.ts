type CacheEntry<T> = { data?: T; expiresAt: number; promise?: Promise<T> };
const cache = new Map<string, CacheEntry<unknown>>();

export async function cachedRequest<T>(key: string, loader: () => Promise<T>, ttl = 120_000) {
  const existing = cache.get(key) as CacheEntry<T> | undefined;
  if (existing?.data !== undefined && existing.expiresAt > Date.now()) return existing.data;
  if (existing?.promise) return existing.promise;
  const promise = loader().then((data) => {
    cache.set(key, { data, expiresAt: Date.now() + ttl });
    return data;
  }).catch((error) => { cache.delete(key); throw error; });
  cache.set(key, { data: existing?.data, expiresAt: existing?.expiresAt ?? 0, promise });
  return promise;
}

export function invalidateClientCache(prefix: string) {
  for (const key of cache.keys()) if (key.startsWith(prefix)) cache.delete(key);
}

export function resetClientCache() {
  cache.clear();
}
