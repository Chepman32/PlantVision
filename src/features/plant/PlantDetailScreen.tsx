import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Text, Card, Chip, Button } from '@/ui/components';
import { colors, spacing, borderRadius } from '@/ui/tokens';
import { getPlantById } from '@/services/db';
import type { RootStackParamList } from '@/store/types';

type PlantDetailNavigationProp = NativeStackNavigationProp<RootStackParamList, 'PlantDetail'>;
type PlantDetailRouteProp = RouteProp<RootStackParamList, 'PlantDetail'>;

export const PlantDetailScreen: React.FC = () => {
  const navigation = useNavigation<PlantDetailNavigationProp>();
  const route = useRoute<PlantDetailRouteProp>();
  const plant = getPlantById(route.params.plantId);

  if (!plant) {
    return (
      <View style={styles.container}>
        <Text variant="bodyLarge">Plant not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header Image */}
      <View style={styles.header}>
        <View style={styles.headerImage}>
          <Text variant="displayLarge">🌿</Text>
        </View>
        <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text variant="labelLarge" color={colors.text.primary.dark}>
            ← Back
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Title */}
        <Text variant="displayMedium" style={styles.title}>
          {plant.commonName}
        </Text>
        <Text variant="bodyLarge" color={colors.text.secondary.light} style={styles.latinName}>
          {plant.latinName}
        </Text>

        {/* Tags */}
        <View style={styles.tags}>
          {plant.tags.map((tag) => (
            <Chip key={tag} label={tag} variant="filled" style={styles.tag} />
          ))}
        </View>

        {/* Overview */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Overview
          </Text>
          <Text variant="bodyMedium">{plant.description}</Text>
          <View style={styles.familyInfo}>
            <Text variant="bodySmall" color={colors.text.secondary.light}>
              Family: {plant.family}
            </Text>
          </View>
        </Card>

        {/* Care Requirements */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Care Requirements
          </Text>

          <View style={styles.careItem}>
            <Text variant="labelMedium">☀️ Light</Text>
            <Text variant="bodyMedium" color={colors.text.secondary.light}>
              {plant.light.charAt(0).toUpperCase() + plant.light.slice(1)}
            </Text>
          </View>

          <View style={styles.careItem}>
            <Text variant="labelMedium">💧 Water</Text>
            <Text variant="bodyMedium" color={colors.text.secondary.light}>
              {plant.water.charAt(0).toUpperCase() + plant.water.slice(1)}
            </Text>
          </View>

          <View style={styles.careItem}>
            <Text variant="labelMedium">🌱 Soil</Text>
            <Text variant="bodyMedium" color={colors.text.secondary.light}>
              {plant.soil.charAt(0).toUpperCase() + plant.soil.slice(1)}
            </Text>
          </View>

          <View style={styles.careItem}>
            <Text variant="labelMedium">⚠️ Toxicity</Text>
            <Text variant="bodyMedium" color={colors.text.secondary.light}>
              {plant.toxicity.charAt(0).toUpperCase() + plant.toxicity.slice(1)}
            </Text>
          </View>
        </Card>

        {/* Care Tips */}
        <Card variant="elevated" padding={6} style={styles.section}>
          <Text variant="labelLarge" style={styles.sectionTitle}>
            Care Tips
          </Text>
          {plant.careTips.map((tip, index) => (
            <View key={index} style={styles.tipItem}>
              <Text variant="bodyMedium">• {tip}</Text>
            </View>
          ))}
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
    height: 200,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.surface.light,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: spacing[6],
    padding: spacing[3],
    backgroundColor: colors.overlay.medium,
    borderRadius: 20,
  },
  content: {
    padding: spacing[6],
  },
  title: {
    marginBottom: spacing[2],
  },
  latinName: {
    fontStyle: 'italic',
    marginBottom: spacing[4],
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing[6],
  },
  tag: {
    marginRight: spacing[2],
    marginBottom: spacing[2],
  },
  section: {
    marginBottom: spacing[6],
  },
  sectionTitle: {
    marginBottom: spacing[4],
  },
  familyInfo: {
    marginTop: spacing[4],
    paddingTop: spacing[4],
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  careItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing[3],
  },
  tipItem: {
    marginBottom: spacing[2],
  },
});
