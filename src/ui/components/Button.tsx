import React from 'react';
import { Pressable, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { Text } from './Text';
import { colors } from '../tokens/colors';
import { spacing, borderRadius } from '../tokens/spacing';
import { springConfigs, timingConfigs } from '../animations';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  style,
  testID,
  accessibilityLabel,
}) => {
  const scale = useSharedValue(1);
  const opacity = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, springConfigs.snappy);
    opacity.value = withTiming(0.8, timingConfigs.fast);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, springConfigs.default);
    opacity.value = withTiming(1, timingConfigs.fast);
  };

  const getVariantStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary[600],
        };
      case 'secondary':
        return {
          backgroundColor: colors.secondary[600],
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderWidth: 1,
          borderColor: colors.primary[600],
        };
      default:
        return {};
    }
  };

  const getSizeStyle = (): ViewStyle => {
    switch (size) {
      case 'small':
        return {
          paddingVertical: spacing[2],
          paddingHorizontal: spacing[4],
        };
      case 'large':
        return {
          paddingVertical: spacing[5],
          paddingHorizontal: spacing[8],
        };
      case 'medium':
      default:
        return {
          paddingVertical: spacing[3],
          paddingHorizontal: spacing[6],
        };
    }
  };

  const getTextColor = (): string => {
    if (disabled) return colors.text.disabled.light;
    if (variant === 'ghost') return colors.primary[600];
    return colors.text.primary.dark;
  };

  const getTextVariant = () => {
    switch (size) {
      case 'small':
        return 'labelSmall' as const;
      case 'large':
        return 'labelLarge' as const;
      case 'medium':
      default:
        return 'labelMedium' as const;
    }
  };

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      style={[
        styles.button,
        getVariantStyle(),
        getSizeStyle(),
        fullWidth && styles.fullWidth,
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
      testID={testID}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
    >
      <Text variant={getTextVariant()} color={getTextColor()}>
        {title}
      </Text>
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.md,
  },
  fullWidth: {
    width: '100%',
  },
  disabled: {
    opacity: 0.4,
  },
});
