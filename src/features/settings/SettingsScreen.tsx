import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text, Card, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useUIStore, useIAPStore } from '@/store';
import type { RootStackParamList } from '@/store/types';

type SettingsNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Settings'>;

export const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsNavigationProp>();
  const { theme, setTheme } = useUIStore();
  const { isPremium } = useIAPStore();

  const settingsItems = [
    {
      title: 'Theme',
      value: theme,
      options: ['light', 'dark', 'auto'],
      onSelect: setTheme,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text variant="labelLarge">← Back</Text>
        </Pressable>
        <Text variant="displayMedium">Settings</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Premium Status */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Premium Status
          </Text>
          {isPremium ? (
            <View style={styles.premiumBadge}>
              <Text variant="bodyLarge">✨ Premium Active</Text>
            </View>
          ) : (
            <>
              <Text variant="bodyMedium" color={colors.text.secondary.light} style={styles.premiumDescription}>
                Unlock extended database, AR features, and advanced schedules
              </Text>
              <Button title="Upgrade to Premium" onPress={() => {}} variant="primary" style={styles.upgradeButton} />
            </>
          )}
        </Card>

        {/* App Settings */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Appearance
          </Text>
          <View style={styles.themeOptions}>
            {['light', 'dark', 'auto'].map((option) => (
              <Pressable
                key={option}
                onPress={() => setTheme(option as any)}
                style={[
                  styles.themeOption,
                  theme === option && styles.themeOptionActive,
                ]}
              >
                <Text
                  variant="labelMedium"
                  color={
                    theme === option
                      ? colors.primary[600]
                      : colors.text.primary.light
                  }
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </Text>
              </Pressable>
            ))}
          </View>
        </Card>

        {/* Data & Storage */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Data & Storage
          </Text>
          <Button
            title="Export Data"
            onPress={() => {}}
            variant="ghost"
            fullWidth
            style={styles.dataButton}
          />
          <Button
            title="Clear Cache"
            onPress={() => {}}
            variant="ghost"
            fullWidth
            style={styles.dataButton}
          />
        </Card>

        {/* About */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            About
          </Text>
          <Text variant="bodyMedium" color={colors.text.secondary.light}>
            PlantVision v1.0.0
          </Text>
          <Text variant="captionLarge" color={colors.text.secondary.light} style={styles.aboutText}>
            Offline plant identification and care
          </Text>
        </Card>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  header: {
    padding: spacing[6],
    paddingTop: 60,
    backgroundColor: colors.primary[50],
  },
  backButton: {
    marginBottom: spacing[4],
  },
  content: {
    padding: spacing[6],
  },
  section: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    marginBottom: spacing[4],
  },
  premiumBadge: {
    padding: spacing[4],
    backgroundColor: colors.primary[100],
    borderRadius: 8,
    alignItems: 'center',
  },
  premiumDescription: {
    marginBottom: spacing[4],
  },
  upgradeButton: {
    marginTop: spacing[2],
  },
  themeOptions: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  themeOption: {
    flex: 1,
    padding: spacing[3],
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border.light,
    alignItems: 'center',
  },
  themeOptionActive: {
    borderColor: colors.primary[600],
    backgroundColor: colors.primary[50],
  },
  dataButton: {
    marginBottom: spacing[2],
  },
  aboutText: {
    marginTop: spacing[2],
  },
});
