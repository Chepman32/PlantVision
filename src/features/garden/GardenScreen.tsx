import React from 'react';
import { View, StyleSheet, FlatList, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text, Card, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useGardenStore, selectSortedPlants } from '@/store';
import { getPlantById } from '@/services/db';
import type { RootStackParamList, UserPlant } from '@/store/types';

type GardenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Garden'>;

export const GardenScreen: React.FC = () => {
  const navigation = useNavigation<GardenNavigationProp>();
  const plants = useGardenStore(selectSortedPlants);
  const { removePlant } = useGardenStore();

  const renderPlantCard = ({ item }: { item: UserPlant }) => {
    const plant = getPlantById(item.plantId);
    if (!plant) return null;

    return (
      <Pressable
        onPress={() => navigation.navigate('PlantDetail', { plantId: plant.id })}
      >
        <Card variant="elevated" padding={4} style={styles.plantCard}>
          <View style={styles.plantHeader}>
            <View style={styles.plantIcon}>
              <Text variant="displaySmall">🌿</Text>
            </View>
            <View style={styles.plantInfo}>
              <Text variant="labelLarge">{item.nickname || plant.commonName}</Text>
              <Text variant="captionLarge" color={colors.text.secondary.light}>
                {plant.latinName}
              </Text>
              {item.room && (
                <Text variant="captionSmall" color={colors.text.secondary.light}>
                  📍 {item.room}
                </Text>
              )}
            </View>
            <Pressable
              onPress={() => removePlant(item.id)}
              style={styles.deleteButton}
            >
              <Text variant="labelMedium" color={colors.error}>
                🗑️
              </Text>
            </Pressable>
          </View>
        </Card>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text variant="labelLarge">← Back</Text>
        </Pressable>
        <Text variant="displayMedium">My Garden</Text>
        <Text variant="bodyMedium" color={colors.text.secondary.light}>
          {plants.length} {plants.length === 1 ? 'plant' : 'plants'}
        </Text>
      </View>

      {/* Plant List */}
      {plants.length === 0 ? (
        <View style={styles.emptyState}>
          <Text variant="displaySmall" style={styles.emptyIcon}>
            🪴
          </Text>
          <Text variant="bodyLarge" color={colors.text.secondary.light}>
            No plants in your garden yet
          </Text>
          <Button
            title="Identify Your First Plant"
            onPress={() => navigation.navigate('Camera')}
            variant="primary"
            style={styles.emptyButton}
          />
        </View>
      ) : (
        <FlatList
          data={plants}
          renderItem={renderPlantCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}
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
  list: {
    padding: spacing[6],
  },
  plantCard: {
    marginBottom: spacing[4],
  },
  plantHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  plantIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primary[100],
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing[4],
  },
  plantInfo: {
    flex: 1,
  },
  deleteButton: {
    padding: spacing[2],
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing[6],
  },
  emptyIcon: {
    marginBottom: spacing[4],
  },
  emptyButton: {
    marginTop: spacing[6],
  },
});
