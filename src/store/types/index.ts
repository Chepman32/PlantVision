// Core Domain Types

export interface Plant {
  id: string;
  commonName: string;
  latinName: string;
  family: string;
  tags: string[];
  light: LightRequirement;
  water: WaterRequirement;
  soil: SoilType;
  toxicity: ToxicityLevel;
  images: string[];
  careTips: string[];
  description?: string;
  similarSpecies?: string[];
}

export interface UserPlant {
  id: string;
  plantId: string;
  nickname?: string;
  photoUris: string[];
  room?: string;
  createdAt: string;
  updatedAt?: string;
  notes?: PlantNote[];
}

export interface PlantNote {
  id: string;
  userPlantId: string;
  content: string;
  createdAt: string;
  photoUri?: string;
}

export interface Reminder {
  id: string;
  userPlantId: string;
  type: ReminderType;
  everyDays?: number;
  nextAt: string;
  enabled: boolean;
  title: string;
  body?: string;
}

export interface Pack {
  id: string;
  name: string;
  version: string;
  installedAt?: string;
  size: number;
  description: string;
}

export interface IdentificationResult {
  plantId: string;
  confidence: number;
  similarSpecies: Array<{
    plantId: string;
    confidence: number;
  }>;
  capturedImage: string;
  timestamp: string;
}

// Enums and Type Literals

export type LightRequirement = 'low' | 'medium' | 'bright' | 'direct';
export type WaterRequirement = 'low' | 'moderate' | 'high';
export type SoilType = 'sandy' | 'loamy' | 'clay' | 'peaty' | 'chalky';
export type ToxicityLevel = 'none' | 'mild' | 'moderate' | 'severe';
export type ReminderType = 'water' | 'fertilize' | 'prune' | 'repot' | 'custom';

// UI State Types

export interface CameraState {
  isActive: boolean;
  flash: 'on' | 'off' | 'auto';
  cameraType: 'back' | 'front';
  zoom: number;
  isCapturing: boolean;
  lastCapturedUri?: string;
}

export interface IdentifyState {
  isIdentifying: boolean;
  currentResult?: IdentificationResult;
  history: IdentificationResult[];
  error?: string;
}

export interface GardenState {
  plants: UserPlant[];
  sortBy: 'date' | 'name' | 'room';
  groupBy: 'none' | 'room' | 'type';
  filterRoom?: string;
}

export interface RemindersState {
  reminders: Reminder[];
  dueToday: Reminder[];
  upcoming: Reminder[];
}

export interface UIState {
  theme: 'light' | 'dark' | 'auto';
  isOnboarded: boolean;
  lastSync?: string;
  reduceMotion: boolean;
}

export interface IAPState {
  isPremium: boolean;
  purchases: Purchase[];
  products: Product[];
  isRestoring: boolean;
}

export interface Purchase {
  productId: string;
  transactionId: string;
  purchaseDate: string;
  expirationDate?: string;
}

export interface Product {
  productId: string;
  title: string;
  description: string;
  price: string;
  currency: string;
  type: 'monthly' | 'yearly' | 'lifetime';
}

// Component Prop Types

export interface BaseComponentProps {
  testID?: string;
  accessibilityLabel?: string;
  accessibilityHint?: string;
}

export interface GestureComponentProps extends BaseComponentProps {
  onPress?: () => void;
  onLongPress?: () => void;
  onDoubleTap?: () => void;
}

export interface AnimatedComponentProps {
  duration?: number;
  delay?: number;
  stiffness?: number;
  damping?: number;
  mass?: number;
}

// Navigation Types

export type RootStackParamList = {
  Splash: undefined;
  Camera: undefined;
  IdentifyResult: {
    resultId: string;
  };
  PlantDetail: {
    plantId: string;
  };
  Garden: undefined;
  Encyclopedia: undefined;
  Reminders: undefined;
  Settings: undefined;
};

// Service Types

export interface MLInferenceResult {
  predictions: Array<{
    classId: string;
    probability: number;
  }>;
  processingTime: number;
}

export interface DatabaseConfig {
  name: string;
  version: number;
}

export interface NotificationConfig {
  id: string;
  title: string;
  body: string;
  trigger: {
    type: 'time';
    timestamp: number;
  };
  categoryId?: string;
  data?: Record<string, any>;
}

// Utility Types

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
