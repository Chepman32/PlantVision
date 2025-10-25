import React, { useState } from 'react';
import { View, StyleSheet, LayoutChangeEvent } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  runOnJS,
} from 'react-native-reanimated';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import { colors, spacing, shadows } from '@/ui/tokens';
import { springConfigs } from '../animations/useSpring';
import Haptics from '@/services/haptics';

interface DraggableListItem {
  id: string;
  height?: number;
}

interface DraggableListProps<T extends DraggableListItem> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  onReorder: (fromIndex: number, toIndex: number) => void;
  itemHeight?: number;
}

/**
 * Draggable List with Reorder
 * SDD Section 6: Long-press → drag reorder with haptic tick per position
 */
export function DraggableList<T extends DraggableListItem>({
  data,
  renderItem,
  onReorder,
  itemHeight: defaultItemHeight = 80,
}: DraggableListProps<T>) {
  const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
  const [positions, setPositions] = useState<number[]>(
    data.map((_, index) => index)
  );

  return (
    <View style={styles.container}>
      {data.map((item, index) => (
        <DraggableItem
          key={item.id}
          item={item}
          index={index}
          positions={positions}
          draggingIndex={draggingIndex}
          setDraggingIndex={setDraggingIndex}
          setPositions={setPositions}
          onReorder={onReorder}
          itemHeight={item.height || defaultItemHeight}
        >
          {renderItem(item, index)}
        </DraggableItem>
      ))}
    </View>
  );
}

interface DraggableItemProps<T extends DraggableListItem> {
  item: T;
  index: number;
  positions: number[];
  draggingIndex: number | null;
  setDraggingIndex: (index: number | null) => void;
  setPositions: (positions: number[]) => void;
  onReorder: (from: number, to: number) => void;
  itemHeight: number;
  children: React.ReactNode;
}

function DraggableItem<T extends DraggableListItem>({
  item,
  index,
  positions,
  draggingIndex,
  setDraggingIndex,
  setPositions,
  onReorder,
  itemHeight,
  children,
}: DraggableItemProps<T>) {
  const translateY = useSharedValue(0);
  const isDragging = useSharedValue(false);
  const scale = useSharedValue(1);
  const elevation = useSharedValue(0);

  const gestureHandler = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    { startY: number; startIndex: number }
  >({
    onStart: (_, context) => {
      context.startY = translateY.value;
      context.startIndex = index;
      isDragging.value = true;
      scale.value = withSpring(1.02, springConfigs.default);
      elevation.value = withSpring(24, springConfigs.fast);
      runOnJS(setDraggingIndex)(index);
      runOnJS(Haptics.onLongPress)();
    },
    onActive: (event, context) => {
      translateY.value = context.startY + event.translationY;

      // Calculate new position
      const newIndex = Math.round(translateY.value / itemHeight) + context.startIndex;
      const clampedIndex = Math.max(0, Math.min(positions.length - 1, newIndex));

      // Trigger haptic on position change
      if (clampedIndex !== context.startIndex) {
        runOnJS(Haptics.onTick)();
      }
    },
    onEnd: () => {
      const newIndex = Math.round(translateY.value / itemHeight) + index;
      const targetIndex = Math.max(0, Math.min(positions.length - 1, newIndex));

      if (targetIndex !== index) {
        runOnJS(onReorder)(index, targetIndex);
        runOnJS(Haptics.onSelection)();
      }

      translateY.value = withSpring(0, springConfigs.default);
      scale.value = withSpring(1, springConfigs.default);
      elevation.value = withSpring(0, springConfigs.default);
      isDragging.value = false;
      runOnJS(setDraggingIndex)(null);
    },
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: translateY.value },
      { scale: scale.value },
    ],
    zIndex: isDragging.value ? 999 : 1,
    shadowRadius: elevation.value,
    shadowOpacity: elevation.value / 100,
  }));

  return (
    <PanGestureHandler
      onGestureEvent={gestureHandler}
      minPointers={1}
      maxPointers={1}
    >
      <Animated.View style={[styles.item, animatedStyle, { height: itemHeight }]}>
        {children}
      </Animated.View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  item: {
    backgroundColor: colors.surface.light,
    marginBottom: spacing[2],
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    ...shadows.md,
  },
});
