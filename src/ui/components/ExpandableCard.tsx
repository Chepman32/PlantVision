import React from 'react';
import { View, StyleSheet, Dimensions, Pressable } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  withTiming,
  interpolate,
  Extrapolate,
  runOnJS,
} from 'react-native-reanimated';
import { PanGestureHandler, PanGestureHandlerGestureEvent } from 'react-native-gesture-handler';
import { Text } from '@/ui/components';
import { colors, spacing, borderRadius } from '@/ui/tokens';
import { springConfigs, timingConfigs } from './useSpring';
import Haptics from '@/services/haptics';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const MIN_HEIGHT = SCREEN_HEIGHT * 0.4;
const MAX_HEIGHT = SCREEN_HEIGHT * 0.95;

interface ExpandableCardProps {
  children: React.ReactNode;
  onExpand?: () => void;
  onCollapse?: () => void;
  snapPoints?: number[];
}

/**
 * Expandable Bottom Sheet Card
 * SDD Section 6: Card Expansion animation with drag gestures
 */
export const ExpandableCard: React.FC<ExpandableCardProps> = ({
  children,
  onExpand,
  onCollapse,
  snapPoints = [MIN_HEIGHT, MAX_HEIGHT],
}) => {
  const translateY = useSharedValue(0);
  const contextY = useSharedValue(0);
  const [currentSnap, setCurrentSnap] = React.useState(0);

  const gestureHandler = useAnimatedGestureHandler<
    PanGestureHandlerGestureEvent,
    { startY: number }
  >({
    onStart: (_, context) => {
      context.startY = translateY.value;
      runOnJS(Haptics.onPress)();
    },
    onActive: (event, context) => {
      const newY = context.startY + event.translationY;
      // Constrain within bounds
      const minY = -(MAX_HEIGHT - MIN_HEIGHT);
      translateY.value = Math.max(minY, Math.min(0, newY));

      // Haptic feedback at snap points
      const threshold = 50;
      if (Math.abs(newY - minY) < threshold) {
        runOnJS(Haptics.onTick)();
      }
    },
    onEnd: (event) => {
      const targetSnap = event.velocityY < -500 || translateY.value < -100 ? 1 : 0;

      if (targetSnap === 1) {
        translateY.value = withSpring(-(MAX_HEIGHT - MIN_HEIGHT), springConfigs.default);
        runOnJS(setCurrentSnap)(1);
        if (onExpand) runOnJS(onExpand)();
      } else {
        translateY.value = withSpring(0, springConfigs.default);
        runOnJS(setCurrentSnap)(0);
        if (onCollapse) runOnJS(onCollapse)();
      }

      runOnJS(Haptics.onSelection)();
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    const height = MIN_HEIGHT - translateY.value;
    const borderRadiusValue = interpolate(
      translateY.value,
      [0, -(MAX_HEIGHT - MIN_HEIGHT)],
      [24, 0],
      Extrapolate.CLAMP
    );

    return {
      height,
      borderTopLeftRadius: borderRadiusValue,
      borderTopRightRadius: borderRadiusValue,
    };
  });

  const handleTap = () => {
    if (currentSnap === 0) {
      translateY.value = withSpring(-(MAX_HEIGHT - MIN_HEIGHT), springConfigs.default);
      setCurrentSnap(1);
      Haptics.onPress();
      if (onExpand) onExpand();
    }
  };

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <Pressable onPress={handleTap} style={styles.handleContainer}>
          <View style={styles.handle} />
        </Pressable>
        <View style={styles.content}>{children}</View>
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface.light,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  handleContainer: {
    alignItems: 'center',
    paddingVertical: spacing[3],
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.border.light,
    borderRadius: 2,
  },
  content: {
    flex: 1,
    padding: spacing[6],
  },
});
