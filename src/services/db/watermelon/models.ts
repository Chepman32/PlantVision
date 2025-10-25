import { Model, Q } from '@nozbe/watermelondb';
import { field, date, readonly, json, children, relation } from '@nozbe/watermelondb/decorators';

/**
 * WatermelonDB Models
 * Type-safe models for all database tables
 */

// Plant Model
export class Plant extends Model {
  static table = 'plants';
  static associations = {
    user_plants: { type: 'has_many' as const, foreignKey: 'plant_id' },
    identifications: { type: 'has_many' as const, foreignKey: 'plant_id' },
  };

  @field('common_name') commonName!: string;
  @field('latin_name') latinName!: string;
  @field('family') family!: string;
  @json('tags', (json) => json) tags!: string[];
  @field('light') light!: string;
  @field('water') water!: string;
  @field('soil') soil!: string;
  @field('toxicity') toxicity!: string;
  @json('images', (json) => json) images!: string[];
  @json('care_tips', (json) => json) careTips!: string[];
  @field('description') description!: string;
  @json('similar_species', (json) => json) similarSpecies!: string[];

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @children('user_plants') userPlants!: Q.Query<UserPlant>;
  @children('identifications') identifications!: Q.Query<Identification>;
}

// User Plant Model
export class UserPlant extends Model {
  static table = 'user_plants';
  static associations = {
    plants: { type: 'belongs_to' as const, key: 'plant_id' },
    plant_notes: { type: 'has_many' as const, foreignKey: 'user_plant_id' },
    reminders: { type: 'has_many' as const, foreignKey: 'user_plant_id' },
    care_events: { type: 'has_many' as const, foreignKey: 'user_plant_id' },
  };

  @field('plant_id') plantId!: string;
  @field('nickname') nickname?: string;
  @json('photo_uris', (json) => json) photoUris!: string[];
  @field('room') room?: string;
  @field('location_lat') locationLat?: number;
  @field('location_lng') locationLng?: number;
  @date('acquisition_date') acquisitionDate?: Date;
  @field('health_status') healthStatus!: string;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('plants', 'plant_id') plant!: Plant;
  @children('plant_notes') notes!: Q.Query<PlantNote>;
  @children('reminders') reminders!: Q.Query<Reminder>;
  @children('care_events') careEvents!: Q.Query<CareEvent>;
}

// Plant Note Model
export class PlantNote extends Model {
  static table = 'plant_notes';
  static associations = {
    user_plants: { type: 'belongs_to' as const, key: 'user_plant_id' },
  };

  @field('user_plant_id') userPlantId!: string;
  @field('content') content!: string;
  @field('photo_uri') photoUri?: string;
  @field('note_type') noteType!: string;

  @readonly @date('created_at') createdAt!: Date;

  @relation('user_plants', 'user_plant_id') userPlant!: UserPlant;
}

// Reminder Model
export class Reminder extends Model {
  static table = 'reminders';
  static associations = {
    user_plants: { type: 'belongs_to' as const, key: 'user_plant_id' },
  };

  @field('user_plant_id') userPlantId!: string;
  @field('title') title!: string;
  @field('body') body?: string;
  @field('reminder_type') reminderType!: string;
  @field('every_days') everyDays?: number;
  @date('next_at') nextAt!: Date;
  @field('enabled') enabled!: boolean;
  @field('notification_id') notificationId?: string;
  @field('completed_count') completedCount!: number;

  @readonly @date('created_at') createdAt!: Date;
  @readonly @date('updated_at') updatedAt!: Date;

  @relation('user_plants', 'user_plant_id') userPlant!: UserPlant;
}

// Identification Model
export class Identification extends Model {
  static table = 'identifications';
  static associations = {
    plants: { type: 'belongs_to' as const, key: 'plant_id' },
  };

  @field('plant_id') plantId!: string;
  @field('captured_image_uri') capturedImageUri!: string;
  @field('confidence') confidence!: number;
  @json('similar_species', (json) => json) similarSpecies!: Array<{
    plantId: string;
    confidence: number;
  }>;
  @field('processing_time') processingTime!: number;

  @readonly @date('created_at') createdAt!: Date;

  @relation('plants', 'plant_id') plant!: Plant;
}

// Data Pack Model
export class DataPack extends Model {
  static table = 'data_packs';

  @field('pack_name') packName!: string;
  @field('version') version!: string;
  @field('description') description!: string;
  @field('size_bytes') sizeBytes!: number;
  @date('installed_at') installedAt?: Date;
  @field('is_installed') isInstalled!: boolean;
  @field('is_premium') isPremium!: boolean;
}

// Care Event Model
export class CareEvent extends Model {
  static table = 'care_events';
  static associations = {
    user_plants: { type: 'belongs_to' as const, key: 'user_plant_id' },
  };

  @field('user_plant_id') userPlantId!: string;
  @field('event_type') eventType!: string;
  @field('notes') notes?: string;
  @field('photo_uri') photoUri?: string;

  @readonly @date('created_at') createdAt!: Date;

  @relation('user_plants', 'user_plant_id') userPlant!: UserPlant;
}

// App Setting Model
export class AppSetting extends Model {
  static table = 'app_settings';

  @field('key') key!: string;
  @field('value') value!: string;

  @readonly @date('updated_at') updatedAt!: Date;
}

export const models = [
  Plant,
  UserPlant,
  PlantNote,
  Reminder,
  Identification,
  DataPack,
  CareEvent,
  AppSetting,
];
