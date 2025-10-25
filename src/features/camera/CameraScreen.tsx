import React, { useState } from 'react';
import { View, StyleSheet, Pressable, Alert, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text, Button, LoadingSpinner } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useCameraStore, useIdentifyStore } from '@/store';
import { MLService } from '@/services/ml';
import type { RootStackParamList } from '@/store/types';

type CameraNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Camera'>;

const { width, height } = Dimensions.get('window');

export const CameraScreen: React.FC = () => {
  const navigation = useNavigation<CameraNavigationProp>();
  const [isCapturing, setIsCapturing] = useState(false);
  const { flash, cameraType, zoom, toggleFlash, toggleCamera } = useCameraStore();
  const { startIdentifying, setResult, setError } = useIdentifyStore();

  const handleCapture = async () => {
    setIsCapturing(true);
    startIdentifying();

    try {
      // In production, use VisionCamera to capture image
      const mockImageUri = `file://captured_${Date.now()}.jpg`;

      // Run ML inference
      const result = await MLService.identifyPlant(mockImageUri);

      setResult(result);
      setIsCapturing(false);

      // Navigate to result screen
      navigation.navigate('IdentifyResult', { resultId: result.timestamp });
    } catch (error) {
      setError('Failed to identify plant. Please try again.');
      setIsCapturing(false);
      Alert.alert('Error', 'Failed to identify plant');
    }
  };

  const navigateToGarden = () => {
    navigation.navigate('Garden');
  };

  const navigateToEncyclopedia = () => {
    navigation.navigate('Encyclopedia');
  };

  const navigateToSettings = () => {
    navigation.navigate('Settings');
  };

  return (
    <View style={styles.container}>
      {/* Camera Preview */}
      <View style={styles.preview}>
        <View style={styles.mockCamera}>
          <Text variant="bodyLarge" color={colors.text.secondary.dark}>
            Camera Preview
          </Text>
          <Text variant="captionLarge" color={colors.text.secondary.dark} style={styles.hint}>
            (VisionCamera integration in production)
          </Text>
        </View>
      </View>

      {/* Top Controls */}
      <View style={styles.topControls}>
        <Pressable onPress={toggleFlash} style={styles.iconButton}>
          <Text variant="bodyLarge" color={colors.text.primary.dark}>
            ⚡ {flash}
          </Text>
        </Pressable>
        <Pressable onPress={navigateToSettings} style={styles.iconButton}>
          <Text variant="bodyLarge" color={colors.text.primary.dark}>
            ⚙️
          </Text>
        </Pressable>
      </View>

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        <Pressable onPress={navigateToGarden} style={styles.navButton}>
          <Text variant="labelMedium" color={colors.text.primary.dark}>
            🪴 Garden
          </Text>
        </Pressable>

        <Pressable
          onPress={handleCapture}
          disabled={isCapturing}
          style={[styles.shutterButton, isCapturing && styles.shutterDisabled]}
        >
          {isCapturing ? (
            <LoadingSpinner size={40} color={colors.primary[600]} />
          ) : (
            <View style={styles.shutterInner} />
          )}
        </Pressable>

        <Pressable onPress={navigateToEncyclopedia} style={styles.navButton}>
          <Text variant="labelMedium" color={colors.text.primary.dark}>
            📚 Browse
          </Text>
        </Pressable>
      </View>

      {/* Gesture Hints */}
      <View style={styles.hints}>
        <Text variant="captionSmall" color={colors.text.secondary.dark}>
          Swipe up for Garden • Swipe left for Encyclopedia
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
  },
  preview: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockCamera: {
    width: width * 0.8,
    height: width * 0.8,
    backgroundColor: colors.surface.darkElevated,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.primary[600],
    borderStyle: 'dashed',
  },
  hint: {
    marginTop: spacing[2],
    textAlign: 'center',
  },
  topControls: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[6],
  },
  iconButton: {
    padding: spacing[3],
    backgroundColor: colors.overlay.medium,
    borderRadius: 24,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: spacing[6],
  },
  navButton: {
    padding: spacing[3],
    backgroundColor: colors.overlay.medium,
    borderRadius: 20,
  },
  shutterButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.surface.light,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: colors.primary[600],
  },
  shutterInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary[600],
  },
  shutterDisabled: {
    opacity: 0.6,
  },
  hints: {
    position: 'absolute',
    bottom: 140,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
});
