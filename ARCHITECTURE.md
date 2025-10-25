# PlantVision Architecture

## Overview

PlantVision is built following a feature-based architecture with clear separation of concerns. The app is designed to work entirely offline, with all core functionality available without an internet connection.

## Layer Architecture

```
┌─────────────────────────────────────┐
│         UI Layer (Features)         │
│  Camera | Identify | Garden | etc.  │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│       State Management (Zustand)    │
│  camera | identify | garden | etc.  │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│         Services Layer              │
│   ML | DB | Notifications | IAP     │
└─────────────────────────────────────┘
```

## Directory Structure

### `/src/features`
Feature modules organized by functionality:
- `camera/` - Camera capture and preview
- `identify/` - Plant identification flow
- `plant/` - Plant details and encyclopedia
- `garden/` - User's plant collection
- `reminders/` - Care reminders
- `settings/` - App settings

Each feature is self-contained with its screens and components.

### `/src/services`
Business logic and external integrations:
- `ml/` - Machine learning inference (TFLite/Core ML)
- `db/` - Local database (WatermelonDB + sample data)
- `notifications/` - Local notification scheduling
- `iap/` - In-app purchase handling

### `/src/ui`
Reusable UI building blocks:
- `components/` - Shared components (Button, Card, Text, etc.)
- `tokens/` - Design tokens (colors, typography, spacing)
- `animations/` - Reanimated utilities and motion specs

### `/src/store`
Zustand state management:
- `slices/` - State slices per feature
- `types/` - TypeScript type definitions

### `/src/navigation`
React Navigation configuration with gesture support.

## State Management

**Zustand** is used for global state with these slices:

- `cameraSlice` - Camera state (flash, zoom, last capture)
- `identifySlice` - Identification results and history
- `gardenSlice` - User's plant collection
- `remindersSlice` - Reminders and due dates
- `uiSlice` - UI preferences (theme, onboarding)
- `iapSlice` - Premium status and purchases

Each slice is persisted to AsyncStorage using Zustand middleware.

## Data Flow

### Identification Flow
```
User captures photo
       ↓
Camera stores temp image
       ↓
ML Service runs inference
       ↓
Identify slice stores result
       ↓
Navigate to Result screen
       ↓
User can save to Garden
```

### Reminder Flow
```
User creates reminder
       ↓
Reminder slice stores data
       ↓
Notification service schedules
       ↓
OS triggers notification
       ↓
User taps action (Done/Snooze)
       ↓
Reminder slice updates state
```

## Animation System

Built on **Reanimated 3** with physics-based animations:

- Spring configs: gentle (180/22), default (240/18), snappy (320/14)
- Timing configs: fast (220ms), default (260ms), slow (360ms)
- Gesture handlers for press, long-press, pan, pinch
- Reduce Motion support

All animations follow the SDD motion specifications.

## Offline-First Design

1. **ML Models**: Bundled .tflite or .mlmodelc files
2. **Plant Database**: Pre-loaded SQLite with FTS
3. **Images**: Stored in app's document directory
4. **State**: Persisted to AsyncStorage
5. **Reminders**: Local notifications only
6. **IAP**: Receipt cached after first validation

Optional data packs can be downloaded by user request but are not required.

## Performance Considerations

- **Cold Launch**: Splash → Camera in <2s
- **Camera**: 60fps preview with VisionCamera
- **ML Inference**: <2s on-device
- **Animations**: 60fps with worklets
- **Memory**: LRU cache for images (max 50 thumbnails)

## Security & Privacy

- **No Analytics**: Zero telemetry or tracking
- **No Cloud**: All data stays local
- **No Network**: Core features work offline
- **No Permissions**: Only camera (for photo capture)

## Platform-Specific

### iOS
- Uses Core ML for inference
- SF Pro fonts
- UNUserNotificationCenter for reminders
- StoreKit for IAP

### Android
- Uses TFLite for inference
- System fonts
- NotificationManager for reminders
- Google Play Billing for IAP

## Testing Strategy

- Unit tests: Services and state logic
- Integration tests: Feature flows
- E2E tests: Critical paths (capture → identify → save)
- Snapshot tests: UI components

## Future Enhancements

- AR plant placement (Premium)
- Extended species database (1000+)
- Advanced care schedules
- Export/import data
- Offline sync between devices (local network)
