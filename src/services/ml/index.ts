import type { MLInferenceResult, IdentificationResult } from '@/store/types';
import { samplePlants } from '../db/plantData';

/**
 * Mock ML Inference Service
 * In production, this would use TFLite or Core ML for on-device plant identification
 */

export class MLService {
  /**
   * Identify plant from image
   * @param imageUri - URI of the captured image
   * @returns Identification result with top predictions
   */
  static async identifyPlant(imageUri: string): Promise<IdentificationResult> {
    // Simulate ML processing time
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Mock inference - randomly select plants with confidence scores
    const shuffled = [...samplePlants].sort(() => 0.5 - Math.random());
    const topPlant = shuffled[0];
    const similarPlants = shuffled.slice(1, 4);

    const result: IdentificationResult = {
      plantId: topPlant.id,
      confidence: 0.85 + Math.random() * 0.13, // 85-98%
      similarSpecies: similarPlants.map((plant, index) => ({
        plantId: plant.id,
        confidence: 0.6 - index * 0.15 + Math.random() * 0.1,
      })),
      capturedImage: imageUri,
      timestamp: new Date().toISOString(),
    };

    return result;
  }

  /**
   * Low-level inference (for actual ML model integration)
   */
  static async runInference(imageUri: string): Promise<MLInferenceResult> {
    const startTime = Date.now();

    // Simulate preprocessing and inference
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock predictions
    const predictions = samplePlants.slice(0, 5).map((plant, index) => ({
      classId: plant.id,
      probability: Math.max(0.1, 0.9 - index * 0.2 + Math.random() * 0.1),
    }));

    return {
      predictions: predictions.sort((a, b) => b.probability - a.probability),
      processingTime: Date.now() - startTime,
    };
  }

  /**
   * Preprocess image for ML model
   * @param imageUri - Source image URI
   * @returns Preprocessed image data
   */
  static async preprocessImage(imageUri: string): Promise<ArrayBuffer> {
    // In production: resize, normalize, convert to tensor
    // For now, return empty buffer
    return new ArrayBuffer(0);
  }
}

export default MLService;
