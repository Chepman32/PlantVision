import type { NotificationConfig, Reminder } from '@/store/types';

/**
 * Local Notification Service
 * Handles scheduling and managing local notifications for reminders
 */

export class NotificationService {
  /**
   * Request notification permissions
   */
  static async requestPermissions(): Promise<boolean> {
    // In production, use native notification APIs
    // For now, assume granted
    console.log('Notification permissions requested');
    return true;
  }

  /**
   * Schedule a local notification
   */
  static async scheduleNotification(
    reminder: Reminder
  ): Promise<string> {
    const config: NotificationConfig = {
      id: reminder.id,
      title: reminder.title,
      body: reminder.body || this.getDefaultBody(reminder.type),
      trigger: {
        type: 'time',
        timestamp: new Date(reminder.nextAt).getTime(),
      },
      categoryId: reminder.type,
      data: {
        reminderId: reminder.id,
        userPlantId: reminder.userPlantId,
        type: reminder.type,
      },
    };

    console.log('Scheduling notification:', config);
    // In production, use PushNotificationIOS or @notifee/react-native
    return config.id;
  }

  /**
   * Cancel a scheduled notification
   */
  static async cancelNotification(notificationId: string): Promise<void> {
    console.log('Canceling notification:', notificationId);
    // In production, cancel using native API
  }

  /**
   * Cancel all notifications for a user plant
   */
  static async cancelAllForUserPlant(userPlantId: string): Promise<void> {
    console.log('Canceling all notifications for plant:', userPlantId);
    // In production, query and cancel all related notifications
  }

  /**
   * Get default notification body for reminder type
   */
  private static getDefaultBody(type: Reminder['type']): string {
    switch (type) {
      case 'water':
        return 'Time to water your plant!';
      case 'fertilize':
        return 'Time to fertilize your plant!';
      case 'prune':
        return 'Time to prune your plant!';
      case 'repot':
        return 'Time to repot your plant!';
      case 'custom':
      default:
        return 'Plant care reminder';
    }
  }

  /**
   * Handle notification action (Done, Snooze)
   */
  static handleNotificationAction(
    action: string,
    data: Record<string, any>
  ): void {
    console.log('Notification action:', action, data);
    // In production, update reminder state based on action
  }
}

export default NotificationService;
