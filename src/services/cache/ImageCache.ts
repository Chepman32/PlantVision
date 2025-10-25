import RNFS from 'react-native-fs';
import { Image } from 'react-native';

/**
 * Image Cache Service with LRU
 * SDD Section 12: LRU thumbnail cache with memory budget
 */

interface CacheEntry {
  uri: string;
  size: number;
  lastAccessed: number;
}

class ImageCacheService {
  private cache: Map<string, CacheEntry> = new Map();
  private readonly maxCacheSize = 50 * 1024 * 1024; // 50MB
  private currentSize = 0;
  private readonly cacheDir = `${RNFS.CachesDirectoryPath}/images`;

  async initialize() {
    // Create cache directory if it doesn't exist
    const exists = await RNFS.exists(this.cacheDir);
    if (!exists) {
      await RNFS.mkdir(this.cacheDir);
    }
  }

  /**
   * Get cached image path or download
   */
  async getCachedImage(uri: string): Promise<string> {
    const cacheKey = this.getCacheKey(uri);
    const cachedPath = `${this.cacheDir}/${cacheKey}`;

    // Check if cached
    if (await RNFS.exists(cachedPath)) {
      this.updateAccessTime(cacheKey);
      return `file://${cachedPath}`;
    }

    // Download and cache
    try {
      await RNFS.downloadFile({
        fromUrl: uri,
        toFile: cachedPath,
      }).promise;

      const stats = await RNFS.stat(cachedPath);
      await this.addToCache(cacheKey, parseInt(stats.size));

      return `file://${cachedPath}`;
    } catch (error) {
      console.error('Failed to cache image:', error);
      return uri; // Return original if caching fails
    }
  }

  /**
   * Preload image into memory cache
   */
  async preloadImage(uri: string): Promise<void> {
    return new Promise((resolve, reject) => {
      Image.prefetch(uri)
        .then(() => resolve())
        .catch(reject);
    });
  }

  /**
   * Get thumbnail (resize and cache)
   */
  async getThumbnail(uri: string, size: number = 200): Promise<string> {
    const cacheKey = `thumb_${size}_${this.getCacheKey(uri)}`;
    const cachedPath = `${this.cacheDir}/${cacheKey}`;

    if (await RNFS.exists(cachedPath)) {
      this.updateAccessTime(cacheKey);
      return `file://${cachedPath}`;
    }

    // In production, use image-resize library
    // For now, return original
    return uri;
  }

  /**
   * Add entry to cache with LRU eviction
   */
  private async addToCache(key: string, size: number) {
    // Evict old entries if needed
    while (this.currentSize + size > this.maxCacheSize && this.cache.size > 0) {
      await this.evictLRU();
    }

    this.cache.set(key, {
      uri: `${this.cacheDir}/${key}`,
      size,
      lastAccessed: Date.now(),
    });

    this.currentSize += size;
  }

  /**
   * Evict least recently used entry
   */
  private async evictLRU() {
    let oldestKey: string | null = null;
    let oldestTime = Infinity;

    this.cache.forEach((entry, key) => {
      if (entry.lastAccessed < oldestTime) {
        oldestTime = entry.lastAccessed;
        oldestKey = key;
      }
    });

    if (oldestKey) {
      const entry = this.cache.get(oldestKey);
      if (entry) {
        try {
          await RNFS.unlink(entry.uri);
        } catch (e) {
          // File might not exist
        }
        this.currentSize -= entry.size;
        this.cache.delete(oldestKey);
      }
    }
  }

  /**
   * Update last accessed time
   */
  private updateAccessTime(key: string) {
    const entry = this.cache.get(key);
    if (entry) {
      entry.lastAccessed = Date.now();
    }
  }

  /**
   * Clear entire cache
   */
  async clearCache() {
    try {
      await RNFS.unlink(this.cacheDir);
      await RNFS.mkdir(this.cacheDir);
      this.cache.clear();
      this.currentSize = 0;
    } catch (error) {
      console.error('Failed to clear cache:', error);
    }
  }

  /**
   * Get cache statistics
   */
  getCacheStats() {
    return {
      entryCount: this.cache.size,
      totalSize: this.currentSize,
      maxSize: this.maxCacheSize,
      usagePercent: (this.currentSize / this.maxCacheSize) * 100,
    };
  }

  /**
   * Generate cache key from URI
   */
  private getCacheKey(uri: string): string {
    // Simple hash function
    let hash = 0;
    for (let i = 0; i < uri.length; i++) {
      const char = uri.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash; // Convert to 32bit integer
    }
    return Math.abs(hash).toString(36);
  }
}

export const ImageCache = new ImageCacheService();
export default ImageCache;
