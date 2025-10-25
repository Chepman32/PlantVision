import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { Text } from './Text';
import { colors } from '../tokens/colors';
import { spacing, borderRadius } from '../tokens/spacing';

interface ChipProps {
  label: string;
  variant?: 'filled' | 'outlined';
  color?: string;
  icon?: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  testID?: string;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'filled',
  color,
  icon,
  onPress,
  style,
  testID,
}) => {
  const backgroundColor = color || colors.primary[100];
  const textColor = color ? colors.text.primary.dark : colors.primary[900];

  const getVariantStyle = (): ViewStyle => {
    if (variant === 'outlined') {
      return {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: backgroundColor,
      };
    }
    return {
      backgroundColor,
    };
  };

  const Component = onPress ? Pressable : View;

  return (
    <Component
      onPress={onPress}
      style={[styles.chip, getVariantStyle(), style]}
      testID={testID}
      accessibilityRole={onPress ? 'button' : undefined}
    >
      {icon && <View style={styles.icon}>{icon}</View>}
      <Text
        variant="labelSmall"
        color={variant === 'outlined' ? backgroundColor : textColor}
      >
        {label}
      </Text>
    </Component>
  );
};

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing[1],
    paddingHorizontal: spacing[3],
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
  },
  icon: {
    marginRight: spacing[1],
  },
});
