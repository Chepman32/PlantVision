import { MLService } from '@/services/ml';

describe('ML Service', () => {
  it('should identify plant from image', async () => {
    const mockImageUri = 'file://test.jpg';
    const result = await MLService.identifyPlant(mockImageUri);

    expect(result).toHaveProperty('plantId');
    expect(result).toHaveProperty('confidence');
    expect(result).toHaveProperty('similarSpecies');
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });

  it('should return top predictions sorted by confidence', async () => {
    const mockImageUri = 'file://test.jpg';
    const result = await MLService.runInference(mockImageUri);

    expect(result.predictions).toBeInstanceOf(Array);
    expect(result.predictions.length).toBeGreaterThan(0);

    // Check predictions are sorted by probability (descending)
    for (let i = 0; i < result.predictions.length - 1; i++) {
      expect(result.predictions[i].probability).toBeGreaterThanOrEqual(
        result.predictions[i + 1].probability
      );
    }
  });

  it('should handle processing time', async () => {
    const mockImageUri = 'file://test.jpg';
    const result = await MLService.runInference(mockImageUri);

    expect(result).toHaveProperty('processingTime');
    expect(result.processingTime).toBeGreaterThan(0);
  });
});
