import React from 'react';
import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { textStyles, type TextStyle } from '../tokens/typography';
import { colors } from '../tokens/colors';

interface TextProps extends RNTextProps {
  variant?: TextStyle;
  color?: string;
  align?: 'left' | 'center' | 'right' | 'justify';
}

export const Text: React.FC<TextProps> = ({
  variant = 'bodyMedium',
  color,
  align,
  style,
  children,
  ...props
}) => {
  const variantStyle = textStyles[variant];

  return (
    <RNText
      style={[
        variantStyle,
        color && { color },
        align && { textAlign: align },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
};

const styles = StyleSheet.create({});
