import React, { useState } from 'react';
import { View, StyleSheet, FlatList, Pressable, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text, Card, Chip } from '@/ui/components';
import { colors, spacing, borderRadius } from '@/ui/tokens';
import { samplePlants, searchPlants, filterPlants } from '@/services/db';
import type { RootStackParamList, Plant } from '@/store/types';

type EncyclopediaNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Encyclopedia'>;

export const EncyclopediaScreen: React.FC = () => {
  const navigation = useNavigation<EncyclopediaNavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<Plant['light'] | null>(null);

  const filteredPlants = searchQuery
    ? searchPlants(searchQuery)
    : selectedFilter
    ? filterPlants({ light: selectedFilter })
    : samplePlants;

  const renderPlantCard = ({ item }: { item: Plant }) => (
    <Pressable
      onPress={() => navigation.navigate('PlantDetail', { plantId: item.id })}
    >
      <Card variant="elevated" padding={4} style={styles.plantCard}>
        <View style={styles.plantHeader}>
          <View style={styles.plantIcon}>
            <Text variant="displaySmall">🌿</Text>
          </View>
          <View style={styles.plantInfo}>
            <Text variant="labelLarge">{item.commonName}</Text>
            <Text variant="captionLarge" color={colors.text.secondary.light}>
              {item.latinName}
            </Text>
            <View style={styles.tags}>
              <Chip label={`☀️ ${item.light}`} variant="outlined" style={styles.tag} />
              <Chip label={`💧 ${item.water}`} variant="outlined" style={styles.tag} />
            </View>
          </View>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text variant="labelLarge">← Back</Text>
        </Pressable>
        <Text variant="displayMedium">Encyclopedia</Text>

        {/* Search */}
        <TextInput
          style={styles.searchInput}
          placeholder="Search plants..."
          placeholderTextColor={colors.text.secondary.light}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        {/* Filters */}
        <View style={styles.filters}>
          <Chip
            label="All"
            variant={selectedFilter === null ? 'filled' : 'outlined'}
            onPress={() => setSelectedFilter(null)}
            style={styles.filterChip}
          />
          <Chip
            label="☀️ Bright"
            variant={selectedFilter === 'bright' ? 'filled' : 'outlined'}
            onPress={() => setSelectedFilter('bright')}
            style={styles.filterChip}
          />
          <Chip
            label="☀️ Medium"
            variant={selectedFilter === 'medium' ? 'filled' : 'outlined'}
            onPress={() => setSelectedFilter('medium')}
            style={styles.filterChip}
          />
          <Chip
            label="☀️ Low"
            variant={selectedFilter === 'low' ? 'filled' : 'outlined'}
            onPress={() => setSelectedFilter('low')}
            style={styles.filterChip}
          />
        </View>
      </View>

      {/* Plant List */}
      <FlatList
        data={filteredPlants}
        renderItem={renderPlantCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text variant="bodyLarge" color={colors.text.secondary.light}>
              No plants found
            </Text>
          </View>
        }
      />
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
  searchInput: {
    height: 48,
    backgroundColor: colors.surface.light,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing[4],
    marginTop: spacing[4],
    fontSize: 16,
    color: colors.text.primary.light,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing[4],
  },
  filterChip: {
    marginRight: spacing[2],
    marginBottom: spacing[2],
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
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing[2],
  },
  tag: {
    marginRight: spacing[2],
  },
  emptyState: {
    padding: spacing[8],
    alignItems: 'center',
  },
});
