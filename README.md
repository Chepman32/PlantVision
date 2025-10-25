# PlantVision

> Offline-first plant identification and care app built with React Native

PlantVision is a production-ready mobile application that identifies plants from photos and provides comprehensive care guidelines, all while working entirely offline. No internet connection required for core features.

## Features

- **Offline Plant Identification**: On-device ML inference for instant plant identification
- **Care Guidelines**: Detailed care instructions for light, water, soil, and more
- **My Garden**: Track your plants with photos, notes, and custom nicknames
- **Smart Reminders**: Local notifications for watering, fertilizing, and other care tasks
- **Encyclopedia**: Browse and search an extensive offline plant database
- **Premium Features**: Extended database, AR placement, and advanced scheduling (IAP)
- **Privacy-First**: All data stays on your device

## Tech Stack

- **React Native** 0.76.0 with TypeScript
- **React Navigation** 7.0 for routing
- **Reanimated** 3.16 for smooth 60fps animations
- **Gesture Handler** 2.20 for gesture-first UX
- **Skia** for custom rendering and particle effects
- **Zustand** 5.0 for state management
- **VisionCamera** 4.6 for camera functionality
- **WatermelonDB** for local SQLite storage
- **react-native-iap** for in-app purchases

## Project Structure

```
/src
  /features      # Feature modules (camera, identify, garden, etc.)
  /services      # Business logic (ML, DB, notifications, IAP)
  /ui            # Reusable components, tokens, animations
  /store         # Zustand slices and types
  /navigation    # Navigation configuration
  /assets        # Images, models, fonts
```

## Design System

- **Primary Green**: #2E7D32
- **Secondary Moss**: #7CB342
- **Semantic colors**: Water Blue, Light Yellow, Soil Brown
- **Typography**: SF Pro Display/Text (iOS), System (Android)
- **Motion**: Physics-driven animations with spring stiffness 180-320, damping 14-22

## Getting Started

### Prerequisites

- Node.js >= 18
- iOS: Xcode 14+, CocoaPods
- Android: JDK 11+, Android SDK

### Installation

```bash
# Install dependencies
npm install

# iOS specific
cd ios && pod install && cd ..

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## Key Features

### Camera & Identification

- Full-screen camera preview with pinch-to-zoom
- Tap-to-focus with haptic feedback
- Flash control (on/off/auto)
- ML inference runs entirely on-device
- Results show top match with confidence score and similar species

### My Garden

- Save identified plants to your personal collection
- Add custom nicknames, photos, and room locations
- Drag-to-reorder with haptic feedback
- Sort by date, name, or room
- View care timeline and notes

### Reminders

- Schedule recurring reminders (water, fertilize, prune, etc.)
- Local notifications with "Done" and "Snooze" actions
- Auto-reschedule based on periodicity
- Due today and upcoming lists

### Encyclopedia

- Full-text search across 10+ plant species
- Filter by light requirements, water needs, etc.
- Detailed plant profiles with care tips
- Similar species suggestions

## Performance

- Cold launch target: <2s
- Camera preview: 60fps
- ML inference: <2s on-device
- Animations: Physics-based springs, Reduce Motion support
- Memory: LRU cache for thumbnails

## Offline-First

- All core features work without internet
- ML models bundled in app
- Optional data packs are user-initiated downloads
- No analytics or telemetry
- No background network requests

## Monetization

Premium subscription unlocks:
- Extended plant database (1000+ species)
- AR plant placement
- Advanced reminder schedules
- Lifetime, yearly, and monthly options

## License

Copyright © 2025 PlantVision. All rights reserved.

## Credits

Built with Claude Code following production-ready SDD specifications.
