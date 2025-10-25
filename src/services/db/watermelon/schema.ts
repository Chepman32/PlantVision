import { appSchema, tableSchema } from '@nozbe/watermelondb';

/**
 * WatermelonDB Schema
 * Defines all tables and columns for offline storage
 */

export const schema = appSchema({
  version: 1,
  tables: [
    // Plants table - master plant database
    tableSchema({
      name: 'plants',
      columns: [
        { name: 'common_name', type: 'string', isIndexed: true },
        { name: 'latin_name', type: 'string', isIndexed: true },
        { name: 'family', type: 'string' },
        { name: 'tags', type: 'string' }, // JSON array
        { name: 'light', type: 'string' },
        { name: 'water', type: 'string' },
        { name: 'soil', type: 'string' },
        { name: 'toxicity', type: 'string' },
        { name: 'images', type: 'string' }, // JSON array
        { name: 'care_tips', type: 'string' }, // JSON array
        { name: 'description', type: 'string' },
        { name: 'similar_species', type: 'string' }, // JSON array
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // User Plants table - user's garden
    tableSchema({
      name: 'user_plants',
      columns: [
        { name: 'plant_id', type: 'string', isIndexed: true },
        { name: 'nickname', type: 'string', isOptional: true },
        { name: 'photo_uris', type: 'string' }, // JSON array
        { name: 'room', type: 'string', isOptional: true },
        { name: 'location_lat', type: 'number', isOptional: true },
        { name: 'location_lng', type: 'number', isOptional: true },
        { name: 'acquisition_date', type: 'number', isOptional: true },
        { name: 'health_status', type: 'string' }, // healthy, needs_care, critical
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // Plant Notes table
    tableSchema({
      name: 'plant_notes',
      columns: [
        { name: 'user_plant_id', type: 'string', isIndexed: true },
        { name: 'content', type: 'string' },
        { name: 'photo_uri', type: 'string', isOptional: true },
        { name: 'note_type', type: 'string' }, // observation, care_action, milestone
        { name: 'created_at', type: 'number' },
      ],
    }),

    // Reminders table
    tableSchema({
      name: 'reminders',
      columns: [
        { name: 'user_plant_id', type: 'string', isIndexed: true },
        { name: 'title', type: 'string' },
        { name: 'body', type: 'string', isOptional: true },
        { name: 'reminder_type', type: 'string' }, // water, fertilize, prune, repot, custom
        { name: 'every_days', type: 'number', isOptional: true },
        { name: 'next_at', type: 'number' },
        { name: 'enabled', type: 'boolean' },
        { name: 'notification_id', type: 'string', isOptional: true },
        { name: 'completed_count', type: 'number' },
        { name: 'created_at', type: 'number' },
        { name: 'updated_at', type: 'number' },
      ],
    }),

    // Identification History table
    tableSchema({
      name: 'identifications',
      columns: [
        { name: 'plant_id', type: 'string', isIndexed: true },
        { name: 'captured_image_uri', type: 'string' },
        { name: 'confidence', type: 'number' },
        { name: 'similar_species', type: 'string' }, // JSON array
        { name: 'processing_time', type: 'number' },
        { name: 'created_at', type: 'number' },
      ],
    }),

    // Data Packs table
    tableSchema({
      name: 'data_packs',
      columns: [
        { name: 'pack_name', type: 'string', isIndexed: true },
        { name: 'version', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'size_bytes', type: 'number' },
        { name: 'installed_at', type: 'number', isOptional: true },
        { name: 'is_installed', type: 'boolean' },
        { name: 'is_premium', type: 'boolean' },
      ],
    }),

    // Care Events table - historical tracking
    tableSchema({
      name: 'care_events',
      columns: [
        { name: 'user_plant_id', type: 'string', isIndexed: true },
        { name: 'event_type', type: 'string' }, // watered, fertilized, pruned, repotted
        { name: 'notes', type: 'string', isOptional: true },
        { name: 'photo_uri', type: 'string', isOptional: true },
        { name: 'created_at', type: 'number' },
      ],
    }),

    // App Settings table
    tableSchema({
      name: 'app_settings',
      columns: [
        { name: 'key', type: 'string', isIndexed: true },
        { name: 'value', type: 'string' },
        { name: 'updated_at', type: 'number' },
      ],
    }),
  ],
});

export default schema;
