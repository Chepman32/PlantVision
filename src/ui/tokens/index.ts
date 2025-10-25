// Centralized design tokens export

export * from './colors';
export * from './typography';
export * from './spacing';

import { colors } from './colors';
import { textStyles, fontFamilies, fontWeights, fontSizes } from './typography';
import { spacing, borderRadius, shadows, iconSizes } from './spacing';

export const tokens = {
  colors,
  textStyles,
  fontFamilies,
  fontWeights,
  fontSizes,
  spacing,
  borderRadius,
  shadows,
  iconSizes,
} as const;

export default tokens;
