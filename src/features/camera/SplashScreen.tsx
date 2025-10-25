import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  Easing,
} from 'react-native-reanimated';
import { Canvas, Circle, Group } from '@shopify/react-native-skia';
import { colors } from '@/ui/tokens';
import { Text } from '@/ui/components';
import type { RootStackParamList } from '@/store/types';

const { width, height } = Dimensions.get('window');

type SplashNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Splash'>;

export const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashNavigationProp>();
  const opacity = useSharedValue(0);
  const scale = useSharedValue(0.5);

  useEffect(() => {
    // Animate logo appearance
    opacity.value = withSequence(
      withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }),
      withTiming(1, { duration: 1000 }),
      withTiming(0, { duration: 400, easing: Easing.in(Easing.cubic) })
    );

    scale.value = withSequence(
      withTiming(1, { duration: 600, easing: Easing.out(Easing.back(1.5)) }),
      withTiming(1, { duration: 1000 }),
      withTiming(1.2, { duration: 400 })
    );

    // Navigate to Camera after animation
    const timer = setTimeout(() => {
      navigation.replace('Camera');
    }, 2200);

    return () => clearTimeout(timer);
  }, [navigation]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Skia particle animation would go here in production */}
      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Canvas style={styles.canvas}>
          <Group>
            <Circle cx={width / 2} cy={height / 2} r={40} color={colors.primary[600]} />
            <Circle cx={width / 2} cy={height / 2} r={30} color={colors.secondary[600]} />
            <Circle cx={width / 2} cy={height / 2} r={20} color={colors.primary[400]} />
          </Group>
        </Canvas>
        <Text variant="displayLarge" color={colors.text.primary.dark} style={styles.title}>
          PlantVision
        </Text>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  canvas: {
    width: 120,
    height: 120,
    marginBottom: 24,
  },
  title: {
    textAlign: 'center',
  },
});
