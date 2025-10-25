import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from './Text';
import { colors, spacing } from '@/ui/tokens';
import { format } from 'date-fns';

export interface TimelineEvent {
  id: string;
  type: 'watered' | 'fertilized' | 'pruned' | 'repotted' | 'noted' | 'photo';
  title: string;
  description?: string;
  timestamp: string;
  photoUri?: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

/**
 * Timeline Component
 * Displays chronological care events for a plant
 */
export const Timeline: React.FC<TimelineProps> = ({ events }) => {
  const getEventIcon = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'watered':
        return '💧';
      case 'fertilized':
        return '🌱';
      case 'pruned':
        return '✂️';
      case 'repotted':
        return '🪴';
      case 'noted':
        return '📝';
      case 'photo':
        return '📷';
      default:
        return '•';
    }
  };

  const getEventColor = (type: TimelineEvent['type']) => {
    switch (type) {
      case 'watered':
        return colors.water[500];
      case 'fertilized':
        return colors.success;
      case 'pruned':
        return colors.warning;
      case 'repotted':
        return colors.soil[500];
      default:
        return colors.primary[600];
    }
  };

  return (
    <View style={styles.container}>
      {events.map((event, index) => {
        const isLast = index === events.length - 1;
        const eventColor = getEventColor(event.type);

        return (
          <View key={event.id} style={styles.eventContainer}>
            {/* Timeline line */}
            <View style={styles.timelineColumn}>
              <View
                style={[
                  styles.eventDot,
                  { backgroundColor: eventColor },
                ]}
              >
                <Text variant="captionSmall">{getEventIcon(event.type)}</Text>
              </View>
              {!isLast && <View style={styles.timelineLine} />}
            </View>

            {/* Event content */}
            <View style={styles.eventContent}>
              <View style={styles.eventHeader}>
                <Text variant="labelMedium">{event.title}</Text>
                <Text variant="captionSmall" color={colors.text.secondary.light}>
                  {format(new Date(event.timestamp), 'MMM d, h:mm a')}
                </Text>
              </View>

              {event.description && (
                <Text
                  variant="bodySmall"
                  color={colors.text.secondary.light}
                  style={styles.description}
                >
                  {event.description}
                </Text>
              )}

              {event.photoUri && (
                <View style={styles.photoPlaceholder}>
                  <Text variant="captionSmall">📷 Photo attached</Text>
                </View>
              )}
            </View>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  eventContainer: {
    flexDirection: 'row',
    paddingBottom: spacing[6],
  },
  timelineColumn: {
    width: 40,
    alignItems: 'center',
  },
  eventDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.background.light,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border.light,
    marginTop: spacing[2],
  },
  eventContent: {
    flex: 1,
    marginLeft: spacing[4],
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing[2],
  },
  description: {
    marginBottom: spacing[2],
  },
  photoPlaceholder: {
    padding: spacing[3],
    backgroundColor: colors.surface.lightElevated,
    borderRadius: 8,
    marginTop: spacing[2],
  },
});
