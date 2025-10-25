// Color Tokens based on SDD Section 5.1

export const colors = {
  // Primary palette
  primary: {
    50: '#E8F5E9',
    100: '#C8E6C9',
    200: '#A5D6A7',
    300: '#81C784',
    400: '#66BB6A',
    500: '#4CAF50',
    600: '#2E7D32', // Primary Green
    700: '#388E3C',
    800: '#2C6E2F',
    900: '#1B5E20',
  },

  // Secondary Moss
  secondary: {
    50: '#F1F8E9',
    100: '#DCEDC8',
    200: '#C5E1A5',
    300: '#AED581',
    400: '#9CCC65',
    500: '#8BC34A',
    600: '#7CB342', // Secondary Moss
    700: '#689F38',
    800: '#558B2F',
    900: '#33691E',
  },

  // Semantic colors
  water: {
    50: '#E3F2FD',
    100: '#BBDEFB',
    200: '#90CAF9',
    300: '#64B5F6',
    400: '#42A5F5',
    500: '#2196F3',
    600: '#1E88E5',
    700: '#1976D2',
    800: '#1565C0',
    900: '#0D47A1',
  },

  light: {
    50: '#FFFDE7',
    100: '#FFF9C4',
    200: '#FFF59D',
    300: '#FFF176',
    400: '#FFEE58',
    500: '#FFEB3B',
    600: '#FDD835',
    700: '#FBC02D',
    800: '#F9A825',
    900: '#F57F17',
  },

  soil: {
    50: '#EFEBE9',
    100: '#D7CCC8',
    200: '#BCAAA4',
    300: '#A1887F',
    400: '#8D6E63',
    500: '#795548',
    600: '#6D4C41',
    700: '#5D4037',
    800: '#4E342E',
    900: '#3E2723',
  },

  // Surface colors
  surface: {
    light: '#FFFFFF',
    lightElevated: '#F5F5F5',
    dark: '#0C0F0C',
    darkElevated: '#1A1D1A',
  },

  // Background
  background: {
    light: '#FAFAFA',
    dark: '#000000',
  },

  // Text
  text: {
    primary: {
      light: '#000000DE', // 87% opacity
      dark: '#FFFFFFDE',
    },
    secondary: {
      light: '#00000099', // 60% opacity
      dark: '#FFFFFF99',
    },
    disabled: {
      light: '#00000061', // 38% opacity
      dark: '#FFFFFF61',
    },
  },

  // Status colors
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',

  // Overlay
  overlay: {
    light: '#00000033', // 20% opacity
    medium: '#00000080', // 50% opacity
    dark: '#000000CC', // 80% opacity
  },

  // Borders
  border: {
    light: '#0000001F', // 12% opacity
    dark: '#FFFFFF1F',
  },

  // Transparent
  transparent: 'transparent',
} as const;

export type ColorToken = typeof colors;
