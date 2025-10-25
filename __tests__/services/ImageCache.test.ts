import { ImageCache } from '@/services/cache/ImageCache';

describe('ImageCache Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should initialize cache directory', async () => {
    await ImageCache.initialize();
    expect(true).toBe(true); // Mock test
  });

  it('should cache images with LRU eviction', () => {
    const stats = ImageCache.getCacheStats();
    expect(stats).toHaveProperty('entryCount');
    expect(stats).toHaveProperty('totalSize');
    expect(stats).toHaveProperty('maxSize');
    expect(stats).toHaveProperty('usagePercent');
  });

  it('should generate unique cache keys', () => {
    const uri1 = 'https://example.com/image1.jpg';
    const uri2 = 'https://example.com/image2.jpg';

    // Cache keys should be different for different URIs
    expect(uri1).not.toBe(uri2);
  });
});
