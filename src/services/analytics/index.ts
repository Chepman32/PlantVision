/**
 * Offline Analytics Service
 * Privacy-first analytics stored locally only
 */

export enum AnalyticsEvent {
  // App lifecycle
  AppOpened = 'app_opened',
  AppClosed = 'app_closed',

  // Features
  PlantIdentified = 'plant_identified',
  PlantSaved = 'plant_saved',
  PlantDeleted = 'plant_deleted',
  ReminderCreated = 'reminder_created',
  ReminderCompleted = 'reminder_completed',

  // Navigation
  ScreenViewed = 'screen_viewed',

  // Premium
  PremiumViewed = 'premium_viewed',
  PremiumPurchased = 'premium_purchased',

  // AR (Premium)
  ARSessionStarted = 'ar_session_started',
  ARPlantPlaced = 'ar_plant_placed',
}

interface AnalyticsEventData {
  event: AnalyticsEvent;
  properties?: Record<string, any>;
  timestamp: string;
}

class AnalyticsService {
  private events: AnalyticsEventData[] = [];
  private readonly maxEvents = 1000; // Keep last 1000 events

  /**
   * Track an event
   */
  track(event: AnalyticsEvent, properties?: Record<string, any>) {
    const eventData: AnalyticsEventData = {
      event,
      properties,
      timestamp: new Date().toISOString(),
    };

    this.events.push(eventData);

    // Trim old events
    if (this.events.length > this.maxEvents) {
      this.events = this.events.slice(-this.maxEvents);
    }

    console.log('Analytics:', event, properties);
  }

  /**
   * Track screen view
   */
  trackScreen(screenName: string) {
    this.track(AnalyticsEvent.ScreenViewed, { screen: screenName });
  }

  /**
   * Get usage statistics
   */
  getStats() {
    const now = Date.now();
    const last7Days = now - 7 * 24 * 60 * 60 * 1000;
    const last30Days = now - 30 * 24 * 60 * 60 * 1000;

    const recentEvents = this.events.filter(
      (e) => new Date(e.timestamp).getTime() > last7Days
    );

    const monthlyEvents = this.events.filter(
      (e) => new Date(e.timestamp).getTime() > last30Days
    );

    return {
      totalEvents: this.events.length,
      last7Days: recentEvents.length,
      last30Days: monthlyEvents.length,
      mostUsedFeatures: this.getMostUsedFeatures(recentEvents),
      screenViews: this.getScreenViews(recentEvents),
    };
  }

  /**
   * Get most used features
   */
  private getMostUsedFeatures(events: AnalyticsEventData[]) {
    const featureCounts: Record<string, number> = {};

    events.forEach((event) => {
      featureCounts[event.event] = (featureCounts[event.event] || 0) + 1;
    });

    return Object.entries(featureCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([feature, count]) => ({ feature, count }));
  }

  /**
   * Get screen view counts
   */
  private getScreenViews(events: AnalyticsEventData[]) {
    const screenCounts: Record<string, number> = {};

    events
      .filter((e) => e.event === AnalyticsEvent.ScreenViewed)
      .forEach((event) => {
        const screen = event.properties?.screen || 'unknown';
        screenCounts[screen] = (screenCounts[screen] || 0) + 1;
      });

    return Object.entries(screenCounts)
      .sort((a, b) => b[1] - a[1])
      .map(([screen, count]) => ({ screen, count }));
  }

  /**
   * Clear all analytics data
   */
  clear() {
    this.events = [];
    console.log('Analytics cleared');
  }

  /**
   * Export analytics data
   */
  export(): string {
    return JSON.stringify({
      events: this.events,
      stats: this.getStats(),
      exportDate: new Date().toISOString(),
    }, null, 2);
  }
}

export const Analytics = new AnalyticsService();
export default Analytics;
