/**
 * PlantVision - Offline Plant Identifier
 * Main Application Entry Point
 */

import React, { useEffect } from 'react';
import { StatusBar, LogBox } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './src/navigation';
import { ThemeProvider } from './src/ui/theme/ThemeProvider';
import { ErrorBoundary } from './src/ui/components/ErrorBoundary';
import { useUIStore } from './src/store';
import { ImageCache } from './src/services/cache/ImageCache';
import { Analytics, AnalyticsEvent } from './src/services/analytics';

// Ignore specific warnings in development
LogBox.ignoreLogs([
  'Non-serializable values were found in the navigation state',
]);

const App: React.FC = () => {
  const { checkReduceMotion } = useUIStore();

  useEffect(() => {
    // Initialize services
    const initializeApp = async () => {
      // Check accessibility settings
      await checkReduceMotion();

      // Initialize image cache
      await ImageCache.initialize();

      // Track app opened
      Analytics.track(AnalyticsEvent.AppOpened);
    };

    initializeApp();

    // Track app close on unmount
    return () => {
      Analytics.track(AnalyticsEvent.AppClosed);
    };
  }, []);

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <ThemeProvider>
            <StatusBar barStyle="light-content" />
            <RootNavigator />
          </ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
};

export default App;
