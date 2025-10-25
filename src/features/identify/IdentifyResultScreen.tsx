import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RouteProp } from '@react-navigation/native';
import { Text, Card, Chip, Button } from '@/ui/components';
import { colors, spacing, borderRadius } from '@/ui/tokens';
import { useIdentifyStore, useGardenStore } from '@/store';
import { getPlantById } from '@/services/db';
import type { RootStackParamList, UserPlant } from '@/store/types';

type IdentifyResultNavigationProp = NativeStackNavigationProp<RootStackParamList, 'IdentifyResult'>;
type IdentifyResultRouteProp = RouteProp<RootStackParamList, 'IdentifyResult'>;

export const IdentifyResultScreen: React.FC = () => {
  const navigation = useNavigation<IdentifyResultNavigationProp>();
  const route = useRoute<IdentifyResultRouteProp>();
  const { currentResult } = useIdentifyStore();
  const { addPlant } = useGardenStore();

  if (!currentResult) {
    return (
      <View style={styles.container}>
        <Text variant="bodyLarge">No result found</Text>
      </View>
    );
  }

  const plant = getPlantById(currentResult.plantId);

  if (!plant) {
    return (
      <View style={styles.container}>
        <Text variant="bodyLarge">Plant not found</Text>
      </View>
    );
  }

  const handleViewDetails = () => {
    navigation.navigate('PlantDetail', { plantId: plant.id });
  };

  const handleSaveToGarden = () => {
    const userPlant: UserPlant = {
      id: `user-plant-${Date.now()}`,
      plantId: plant.id,
      photoUris: [currentResult.capturedImage],
      createdAt: new Date().toISOString(),
      notes: [],
    };

    addPlant(userPlant);
    navigation.navigate('Garden');
  };

  const confidencePercent = Math.round(currentResult.confidence * 100);

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        {/* Image */}
        <View style={styles.imageContainer}>
          <Text variant="bodyLarge" color={colors.text.secondary.light}>
            📷 Captured Image
          </Text>
        </View>

        {/* Result Card */}
        <Card variant="elevated" padding={6} style={styles.resultCard}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text variant="displaySmall">{plant.commonName}</Text>
              <Text variant="bodyMedium" color={colors.text.secondary.light}>
                {plant.latinName}
              </Text>
            </View>
            <Chip
              label={`${confidencePercent}%`}
              color={confidencePercent > 85 ? colors.success : colors.warning}
            />
          </View>

          {/* Care Requirements */}
          <View style={styles.careRow}>
            <Chip label={`☀️ ${plant.light}`} variant="outlined" style={styles.careChip} />
            <Chip label={`💧 ${plant.water}`} variant="outlined" style={styles.careChip} />
            <Chip label={`🌱 ${plant.soil}`} variant="outlined" style={styles.careChip} />
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <Button
              title="View Full Details"
              onPress={handleViewDetails}
              variant="primary"
              fullWidth
              style={styles.actionButton}
            />
            <Button
              title="Save to Garden"
              onPress={handleSaveToGarden}
              variant="secondary"
              fullWidth
              style={styles.actionButton}
            />
          </View>
        </Card>

        {/* Similar Species */}
        {currentResult.similarSpecies.length > 0 && (
          <View style={styles.similarSection}>
            <Text variant="labelLarge" style={styles.sectionTitle}>
              Similar Species
            </Text>
            {currentResult.similarSpecies.map((similar) => {
              const similarPlant = getPlantById(similar.plantId);
              if (!similarPlant) return null;

              return (
                <Pressable
                  key={similar.plantId}
                  onPress={() => navigation.navigate('PlantDetail', { plantId: similarPlant.id })}
                >
                  <Card variant="outlined" padding={4} style={styles.similarCard}>
                    <View style={styles.similarContent}>
                      <View style={styles.similarText}>
                        <Text variant="labelMedium">{similarPlant.commonName}</Text>
                        <Text variant="captionLarge" color={colors.text.secondary.light}>
                          {similarPlant.latinName}
                        </Text>
                      </View>
                      <Chip
                        label={`${Math.round(similar.confidence * 100)}%`}
                        variant="outlined"
                      />
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* Close Button */}
      <Pressable style={styles.closeButton} onPress={() => navigation.goBack()}>
        <Text variant="labelLarge" color={colors.text.primary.dark}>
          ✕
        </Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  content: {
    padding: spacing[6],
  },
  imageContainer: {
    height: 200,
    backgroundColor: colors.surface.lightElevated,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing[6],
  },
  resultCard: {
    marginBottom: spacing[6],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing[4],
  },
  headerText: {
    flex: 1,
    marginRight: spacing[4],
  },
  careRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing[4],
  },
  careChip: {
    marginRight: spacing[2],
    marginBottom: spacing[2],
  },
  actions: {
    gap: spacing[3],
  },
  actionButton: {
    marginBottom: spacing[2],
  },
  similarSection: {
    marginTop: spacing[4],
  },
  sectionTitle: {
    marginBottom: spacing[4],
  },
  similarCard: {
    marginBottom: spacing[3],
  },
  similarContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  similarText: {
    flex: 1,
    marginRight: spacing[4],
  },
  closeButton: {
    position: 'absolute',
    top: 50,
    right: spacing[6],
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.overlay.medium,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
