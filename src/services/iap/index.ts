import type { Product, Purchase } from '@/store/types';

/**
 * In-App Purchase Service
 * Handles premium features and product purchases
 */

export class IAPService {
  private static products: Product[] = [
    {
      productId: 'com.plantvision.premium.monthly',
      title: 'Premium Monthly',
      description: 'Access all premium features',
      price: '$4.99',
      currency: 'USD',
      type: 'monthly',
    },
    {
      productId: 'com.plantvision.premium.yearly',
      title: 'Premium Yearly',
      description: 'Best value - save 40%',
      price: '$29.99',
      currency: 'USD',
      type: 'yearly',
    },
    {
      productId: 'com.plantvision.premium.lifetime',
      title: 'Premium Lifetime',
      description: 'One-time purchase, lifetime access',
      price: '$79.99',
      currency: 'USD',
      type: 'lifetime',
    },
  ];

  /**
   * Initialize IAP connection
   */
  static async initialize(): Promise<void> {
    console.log('IAP Service initialized');
    // In production, use react-native-iap
    // await RNIap.initConnection();
  }

  /**
   * Get available products
   */
  static async getProducts(): Promise<Product[]> {
    console.log('Fetching products');
    // In production, fetch from app store
    // const products = await RNIap.getProducts([...productIds]);
    return this.products;
  }

  /**
   * Purchase a product
   */
  static async purchase(productId: string): Promise<Purchase> {
    console.log('Purchasing product:', productId);
    // In production, use react-native-iap
    // const purchase = await RNIap.requestPurchase(productId);

    // Mock purchase
    const mockPurchase: Purchase = {
      productId,
      transactionId: `txn_${Date.now()}`,
      purchaseDate: new Date().toISOString(),
    };

    return mockPurchase;
  }

  /**
   * Restore previous purchases
   */
  static async restorePurchases(): Promise<Purchase[]> {
    console.log('Restoring purchases');
    // In production, use react-native-iap
    // const purchases = await RNIap.getAvailablePurchases();
    return [];
  }

  /**
   * Check if user has active premium subscription
   */
  static async isPremiumActive(purchases: Purchase[]): Promise<boolean> {
    if (purchases.length === 0) return false;

    // Check for lifetime purchase
    const hasLifetime = purchases.some((p) =>
      p.productId.includes('lifetime')
    );
    if (hasLifetime) return true;

    // Check subscription expiration
    const latestPurchase = purchases[0];
    if (latestPurchase.expirationDate) {
      return new Date(latestPurchase.expirationDate) > new Date();
    }

    return false;
  }

  /**
   * End IAP connection
   */
  static async disconnect(): Promise<void> {
    console.log('IAP Service disconnected');
    // In production: await RNIap.endConnection();
  }
}

export default IAPService;
