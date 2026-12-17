import { LRUCache } from "lru-cache";
import type { LRUCache as LRU } from "lru-cache";

export interface CacheStats {
  entries: number;
  capacity: number;
}

/** Numbers for the /metrics page. */
export function describeCache(cache: LRU<any, any>): CacheStats {
  return { entries: cache.size, capacity: cache.max ?? 0 };
}
