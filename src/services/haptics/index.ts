import { StyleSheet } from 'react-native';

/**
 * Haptic Feedback Service
 * Provides consistent haptic patterns across the app
 */

export enum HapticPattern {
  // Impact patterns
  ImpactLight = 'impactLight',
  ImpactMedium = 'impactMedium',
  ImpactHeavy = 'impactHeavy',

  // Notification patterns
  NotificationSuccess = 'notificationSuccess',
  NotificationWarning = 'notificationWarning',
  NotificationError = 'notificationError',

  // Selection patterns
  Selection = 'selection',

  // Custom patterns
  Tick = 'tick',
  Bounce = 'bounce',
  Press = 'press',
}

class HapticService {
  private enabled: boolean = true;

  /**
   * Enable or disable haptics globally
   */
  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  /**
   * Trigger a haptic pattern
   */
  trigger(pattern: HapticPattern) {
    if (!this.enabled) return;

    // In production, use react-native-haptic-feedback
    // For now, log the pattern
    console.log(`Haptic: ${pattern}`);

    // Example implementation:
    // import ReactNativeHapticFeedback from 'react-native-haptic-feedback';
    // ReactNativeHapticFeedback.trigger(pattern, {
    //   enableVibrateFallback: true,
    //   ignoreAndroidSystemSettings: false,
    // });
  }

  /**
   * Trigger on button press
   */
  onPress() {
    this.trigger(HapticPattern.ImpactLight);
  }

  /**
   * Trigger on long press
   */
  onLongPress() {
    this.trigger(HapticPattern.ImpactMedium);
  }

  /**
   * Trigger on selection change (picker, tab)
   */
  onSelection() {
    this.trigger(HapticPattern.Selection);
  }

  /**
   * Trigger on success action
   */
  onSuccess() {
    this.trigger(HapticPattern.NotificationSuccess);
  }

  /**
   * Trigger on error
   */
  onError() {
    this.trigger(HapticPattern.NotificationError);
  }

  /**
   * Trigger on warning
   */
  onWarning() {
    this.trigger(HapticPattern.NotificationWarning);
  }

  /**
   * Trigger on scroll tick (e.g., reordering)
   */
  onTick() {
    this.trigger(HapticPattern.Tick);
  }

  /**
   * Custom pattern sequence
   */
  playSequence(patterns: HapticPattern[], delays: number[]) {
    patterns.forEach((pattern, index) => {
      setTimeout(() => {
        this.trigger(pattern);
      }, delays[index] || 0);
    });
  }
}

export const Haptics = new HapticService();
export default Haptics;
