// Typography Tokens based on SDD Section 5.2
// Follows Apple's SF Pro Display/Text and Dynamic Type

export const fontFamilies = {
  display: {
    ios: 'SF Pro Display',
    android: 'System',
    default: 'System',
  },
  text: {
    ios: 'SF Pro Text',
    android: 'System',
    default: 'System',
  },
  mono: {
    ios: 'SF Mono',
    android: 'monospace',
    default: 'monospace',
  },
} as const;

export const fontWeights = {
  ultraLight: '100' as const,
  thin: '200' as const,
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  heavy: '800' as const,
  black: '900' as const,
} as const;

export const fontSizes = {
  // Display sizes (for titles)
  display: {
    large: 34,
    medium: 28,
    small: 22,
  },

  // Text sizes (for body)
  text: {
    xlarge: 20,
    large: 17,
    medium: 15,
    small: 13,
    xsmall: 11,
  },

  // Caption
  caption: {
    large: 12,
    small: 10,
  },
} as const;

export const lineHeights = {
  display: {
    large: 41,
    medium: 34,
    small: 28,
  },
  text: {
    xlarge: 25,
    large: 22,
    medium: 20,
    small: 18,
    xsmall: 16,
  },
  caption: {
    large: 16,
    small: 13,
  },
} as const;

export const letterSpacing = {
  tight: -0.5,
  normal: 0,
  wide: 0.5,
  wider: 1,
} as const;

// Typography style presets
export const textStyles = {
  // Display styles
  displayLarge: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes.display.large,
    lineHeight: lineHeights.display.large,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.tight,
  },
  displayMedium: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes.display.medium,
    lineHeight: lineHeights.display.medium,
    fontWeight: fontWeights.bold,
    letterSpacing: letterSpacing.tight,
  },
  displaySmall: {
    fontFamily: fontFamilies.display,
    fontSize: fontSizes.display.small,
    lineHeight: lineHeights.display.small,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacing.normal,
  },

  // Body text styles
  bodyLarge: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.large,
    lineHeight: lineHeights.text.large,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacing.normal,
  },
  bodyMedium: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.medium,
    lineHeight: lineHeights.text.medium,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacing.normal,
  },
  bodySmall: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.small,
    lineHeight: lineHeights.text.small,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacing.normal,
  },

  // Label styles
  labelLarge: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.large,
    lineHeight: lineHeights.text.large,
    fontWeight: fontWeights.semibold,
    letterSpacing: letterSpacing.normal,
  },
  labelMedium: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.medium,
    lineHeight: lineHeights.text.medium,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacing.normal,
  },
  labelSmall: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.text.small,
    lineHeight: lineHeights.text.small,
    fontWeight: fontWeights.medium,
    letterSpacing: letterSpacing.normal,
  },

  // Caption styles
  captionLarge: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.caption.large,
    lineHeight: lineHeights.caption.large,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacing.normal,
  },
  captionSmall: {
    fontFamily: fontFamilies.text,
    fontSize: fontSizes.caption.small,
    lineHeight: lineHeights.caption.small,
    fontWeight: fontWeights.regular,
    letterSpacing: letterSpacing.normal,
  },
} as const;

export type TextStyle = keyof typeof textStyles;
