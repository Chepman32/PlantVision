import RNFS from 'react-native-fs';
import { Share } from 'react-native';
import { database } from '../db/watermelon/database';

/**
 * Data Export/Import Service
 * Backup and restore user data
 */

export interface ExportData {
  version: string;
  exportDate: string;
  userPlants: any[];
  reminders: any[];
  careEvents: any[];
  notes: any[];
  settings: any[];
}

class ExportService {
  private readonly exportPath = `${RNFS.DocumentDirectoryPath}/plantvision_backup.json`;

  /**
   * Export all user data to JSON
   */
  async exportData(): Promise<string> {
    try {
      // Fetch all user data from database
      const userPlants = await database.collections
        .get('user_plants')
        .query()
        .fetch();

      const reminders = await database.collections
        .get('reminders')
        .query()
        .fetch();

      const careEvents = await database.collections
        .get('care_events')
        .query()
        .fetch();

      const notes = await database.collections
        .get('plant_notes')
        .query()
        .fetch();

      const settings = await database.collections
        .get('app_settings')
        .query()
        .fetch();

      // Create export object
      const exportData: ExportData = {
        version: '1.0.0',
        exportDate: new Date().toISOString(),
        userPlants: userPlants.map((p) => p._raw),
        reminders: reminders.map((r) => r._raw),
        careEvents: careEvents.map((e) => e._raw),
        notes: notes.map((n) => n._raw),
        settings: settings.map((s) => s._raw),
      };

      // Write to file
      const json = JSON.stringify(exportData, null, 2);
      await RNFS.writeFile(this.exportPath, json, 'utf8');

      return this.exportPath;
    } catch (error) {
      console.error('Export failed:', error);
      throw new Error('Failed to export data');
    }
  }

  /**
   * Import data from JSON file
   */
  async importData(filePath: string): Promise<boolean> {
    try {
      // Read file
      const json = await RNFS.readFile(filePath, 'utf8');
      const importData: ExportData = JSON.parse(json);

      // Validate version
      if (!importData.version) {
        throw new Error('Invalid backup file');
      }

      // Import data in transaction
      await database.write(async () => {
        // Import user plants
        const userPlantsCollection = database.collections.get('user_plants');
        for (const plantData of importData.userPlants) {
          await userPlantsCollection.create((plant: any) => {
            Object.assign(plant, plantData);
          });
        }

        // Import reminders
        const remindersCollection = database.collections.get('reminders');
        for (const reminderData of importData.reminders) {
          await remindersCollection.create((reminder: any) => {
            Object.assign(reminder, reminderData);
          });
        }

        // Import care events
        const careEventsCollection = database.collections.get('care_events');
        for (const eventData of importData.careEvents) {
          await careEventsCollection.create((event: any) => {
            Object.assign(event, eventData);
          });
        }

        // Import notes
        const notesCollection = database.collections.get('plant_notes');
        for (const noteData of importData.notes) {
          await notesCollection.create((note: any) => {
            Object.assign(note, noteData);
          });
        }

        // Import settings
        const settingsCollection = database.collections.get('app_settings');
        for (const settingData of importData.settings) {
          await settingsCollection.create((setting: any) => {
            Object.assign(setting, settingData);
          });
        }
      });

      return true;
    } catch (error) {
      console.error('Import failed:', error);
      throw new Error('Failed to import data');
    }
  }

  /**
   * Share backup file
   */
  async shareBackup(): Promise<void> {
    try {
      const filePath = await this.exportData();

      await Share.share({
        title: 'PlantVision Backup',
        message: 'Your PlantVision data backup',
        url: `file://${filePath}`,
      });
    } catch (error) {
      console.error('Share failed:', error);
      throw new Error('Failed to share backup');
    }
  }

  /**
   * Get backup file size
   */
  async getBackupSize(): Promise<number> {
    try {
      const exists = await RNFS.exists(this.exportPath);
      if (!exists) return 0;

      const stats = await RNFS.stat(this.exportPath);
      return parseInt(stats.size);
    } catch (error) {
      return 0;
    }
  }

  /**
   * Delete backup file
   */
  async deleteBackup(): Promise<void> {
    try {
      const exists = await RNFS.exists(this.exportPath);
      if (exists) {
        await RNFS.unlink(this.exportPath);
      }
    } catch (error) {
      console.error('Delete backup failed:', error);
    }
  }
}

export const ExportService = new ExportService();
export default ExportService;
