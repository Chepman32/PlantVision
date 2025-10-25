import React from 'react';
import { View, StyleSheet, SectionList, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Text, Card, Chip, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useRemindersStore, useGardenStore } from '@/store';
import { getPlantById } from '@/services/db';
import type { RootStackParamList, Reminder } from '@/store/types';

type RemindersNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Reminders'>;

export const RemindersScreen: React.FC = () => {
  const navigation = useNavigation<RemindersNavigationProp>();
  const { dueToday, upcoming, toggleReminder, completeReminder } = useRemindersStore();
  const { plants } = useGardenStore();

  const sections = [
    { title: 'Due Today', data: dueToday },
    { title: 'Upcoming', data: upcoming },
  ];

  const renderReminderCard = ({ item }: { item: Reminder }) => {
    const userPlant = plants.find((p) => p.id === item.userPlantId);
    const plant = userPlant ? getPlantById(userPlant.plantId) : null;

    return (
      <Card variant="elevated" padding={4} style={styles.reminderCard}>
        <View style={styles.reminderHeader}>
          <View style={styles.reminderInfo}>
            <Text variant="labelLarge">{item.title}</Text>
            {plant && (
              <Text variant="captionLarge" color={colors.text.secondary.light}>
                {userPlant?.nickname || plant.commonName}
              </Text>
            )}
            <Text variant="captionSmall" color={colors.text.secondary.light}>
              {new Date(item.nextAt).toLocaleDateString()}
            </Text>
          </View>
          <View style={styles.actions}>
            <Pressable
              onPress={() => completeReminder(item.id)}
              style={styles.actionButton}
            >
              <Text variant="labelMedium">✓ Done</Text>
            </Pressable>
            <Pressable
              onPress={() => toggleReminder(item.id)}
              style={styles.actionButton}
            >
              <Text variant="labelMedium">{item.enabled ? '🔔' : '🔕'}</Text>
            </Pressable>
          </View>
        </View>
      </Card>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text variant="labelLarge">← Back</Text>
        </Pressable>
        <Text variant="displayMedium">Reminders</Text>
      </View>

      {/* Reminders List */}
      {dueToday.length === 0 && upcoming.length === 0 ? (
        <View style={styles.emptyState}>
          <Text variant="displaySmall" style={styles.emptyIcon}>
            🔔
          </Text>
          <Text variant="bodyLarge" color={colors.text.secondary.light}>
            No reminders set
          </Text>
        </View>
      ) : (
        <SectionList
          sections={sections}
          renderItem={renderReminderCard}
          renderSectionHeader={({ section }) =>
            section.data.length > 0 ? (
              <Text variant="labelLarge" style={styles.sectionHeader}>
                {section.title}
              </Text>
            ) : null
          }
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
  sectionHeader: {
    marginBottom: spacing[4],
    marginTop: spacing[2],
  },
  reminderCard: {
    marginBottom: spacing[4],
  },
  reminderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  reminderInfo: {
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing[2],
  },
  actionButton: {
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
});
