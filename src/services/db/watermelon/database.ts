import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { schema } from './schema';
import { models } from './models';

/**
 * WatermelonDB Database Instance
 * Configures and exports the database instance
 */

const adapter = new SQLiteAdapter({
  schema,
  // Optional: Enable for debugging
  // jsi: true, // Use JSI for better performance
  // onSetUpError: (error) => {
  //   console.error('Database setup error:', error);
  // },
});

export const database = new Database({
  adapter,
  modelClasses: models,
});

export default database;
