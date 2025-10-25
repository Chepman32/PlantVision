import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StyleSheet } from 'react-native';
import type { RootStackParamList } from '@/store/types';

// Import screens
import { SplashScreen } from '@/features/camera/SplashScreen';
import { CameraScreen } from '@/features/camera/CameraScreen';
import { IdentifyResultScreen } from '@/features/identify/IdentifyResultScreen';
import { PlantDetailScreen } from '@/features/plant/PlantDetailScreen';
import { GardenScreen } from '@/features/garden/GardenScreen';
import { EncyclopediaScreen } from '@/features/plant/EncyclopediaScreen';
import { RemindersScreen } from '@/features/reminders/RemindersScreen';
import { SettingsScreen } from '@/features/settings/SettingsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const RootNavigator: React.FC = () => {
  return (
    <GestureHandlerRootView style={styles.container}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{
            headerShown: false,
            animation: 'fade',
            gestureEnabled: true,
            fullScreenGestureEnabled: true,
          }}
        >
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{ animation: 'none' }}
          />
          <Stack.Screen
            name="Camera"
            component={CameraScreen}
            options={{ gestureEnabled: false }}
          />
          <Stack.Screen
            name="IdentifyResult"
            component={IdentifyResultScreen}
            options={{
              animation: 'slide_from_bottom',
              presentation: 'card',
            }}
          />
          <Stack.Screen
            name="PlantDetail"
            component={PlantDetailScreen}
            options={{
              animation: 'slide_from_right',
            }}
          />
          <Stack.Screen name="Garden" component={GardenScreen} />
          <Stack.Screen name="Encyclopedia" component={EncyclopediaScreen} />
          <Stack.Screen name="Reminders" component={RemindersScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
