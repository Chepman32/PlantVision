import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { useUIStore } from '@/store';
import { colors } from '@/ui/tokens';

/**
 * Theme System
 * Provides theme context with light/dark/auto modes
 */

export interface Theme {
  isDark: boolean;
  colors: typeof lightTheme.colors;
}

const lightTheme = {
  isDark: false,
  colors: {
    primary: colors.primary[600],
    primaryLight: colors.primary[400],
    primaryDark: colors.primary[800],
    secondary: colors.secondary[600],
    secondaryLight: colors.secondary[400],
    secondaryDark: colors.secondary[800],

    background: colors.background.light,
    surface: colors.surface.light,
    surfaceElevated: colors.surface.lightElevated,

    text: colors.text.primary.light,
    textSecondary: colors.text.secondary.light,
    textDisabled: colors.text.disabled.light,
    textInverse: colors.text.primary.dark,

    border: colors.border.light,

    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,

    overlay: colors.overlay.light,
    overlayMedium: colors.overlay.medium,
    overlayDark: colors.overlay.dark,

    // Semantic colors
    water: colors.water[500],
    light: colors.light[500],
    soil: colors.soil[500],
  },
};

const darkTheme: Theme = {
  isDark: true,
  colors: {
    primary: colors.primary[400],
    primaryLight: colors.primary[300],
    primaryDark: colors.primary[600],
    secondary: colors.secondary[400],
    secondaryLight: colors.secondary[300],
    secondaryDark: colors.secondary[600],

    background: colors.background.dark,
    surface: colors.surface.dark,
    surfaceElevated: colors.surface.darkElevated,

    text: colors.text.primary.dark,
    textSecondary: colors.text.secondary.dark,
    textDisabled: colors.text.disabled.dark,
    textInverse: colors.text.primary.light,

    border: colors.border.dark,

    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,

    overlay: colors.overlay.dark,
    overlayMedium: colors.overlay.medium,
    overlayDark: colors.overlay.light,

    // Semantic colors
    water: colors.water[400],
    light: colors.light[400],
    soil: colors.soil[400],
  },
};

const ThemeContext = createContext<Theme>(lightTheme);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const { theme: themeMode } = useUIStore();

  const theme = useMemo(() => {
    // Determine effective theme
    const effectiveMode =
      themeMode === 'auto'
        ? systemColorScheme || 'light'
        : themeMode;

    return effectiveMode === 'dark' ? darkTheme : lightTheme;
  }, [themeMode, systemColorScheme]);

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};
