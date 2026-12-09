import { LRUCache } from "lru-cache";

export interface CacheStats {
  entries: number;
  capacity: number;
}

/** Numbers for the /metrics page. */
export function describeCache(cache: LRUCache<string, any>): CacheStats {
  return { entries: cache.size, capacity: cache.max };
}
