import { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { Gesture } from 'react-native-gesture-handler';
import { springConfigs } from './useSpring';
import { timingConfigs } from './useTiming';

/**
 * Press scale animation as per SDD Motion Specification 1-1
 * Scale: 1 → 1.06, translateY: 0 → -8
 */
export const usePressScale = (onPress?: () => void) => {
  const scale = useSharedValue(1);
  const translateY = useSharedValue(0);

  const gesture = Gesture.Tap()
    .onBegin(() => {
      scale.value = withSpring(1.06, springConfigs.default);
      translateY.value = withSpring(-8, springConfigs.default);
    })
    .onFinalize(() => {
      scale.value = withTiming(1, timingConfigs.default);
      translateY.value = withTiming(0, timingConfigs.default);
      if (onPress) {
        runOnJS(onPress)();
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { translateY: translateY.value },
    ],
  }));

  return { gesture, animatedStyle };
};

/**
 * Long press animation for drag reorder
 */
export const useLongPressScale = (onLongPress?: () => void) => {
  const scale = useSharedValue(1);
  const elevation = useSharedValue(0);

  const gesture = Gesture.LongPress()
    .minDuration(400)
    .onStart(() => {
      scale.value = withSpring(1.02, springConfigs.default);
      elevation.value = withTiming(24, timingConfigs.fast);
      if (onLongPress) {
        runOnJS(onLongPress)();
      }
    })
    .onFinalize(() => {
      scale.value = withSpring(1, springConfigs.default);
      elevation.value = withTiming(0, timingConfigs.default);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    shadowOpacity: elevation.value / 100,
    shadowRadius: elevation.value,
  }));

  return { gesture, animatedStyle };
};

/**
 * Pan gesture for draggable items
 */
export const usePanGesture = () => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const contextX = useSharedValue(0);
  const contextY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onStart(() => {
      contextX.value = translateX.value;
      contextY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = contextX.value + event.translationX;
      translateY.value = contextY.value + event.translationY;
    })
    .onEnd(() => {
      translateX.value = withSpring(0, springConfigs.default);
      translateY.value = withSpring(0, springConfigs.default);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return { gesture, animatedStyle, translateX, translateY };
};

/**
 * Pinch to zoom gesture
 */
export const usePinchGesture = (minScale = 1, maxScale = 10) => {
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);

  const gesture = Gesture.Pinch()
    .onUpdate((event) => {
      const newScale = savedScale.value * event.scale;
      scale.value = Math.max(minScale, Math.min(newScale, maxScale));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const reset = () => {
    scale.value = withSpring(1, springConfigs.default);
    savedScale.value = 1;
  };

  return { gesture, animatedStyle, scale, reset };
};

/**
 * Expandable card animation
 * Used for Identify Result card
 */
export const useExpandableCard = (minHeight: number, maxHeight: number) => {
  const height = useSharedValue(minHeight);
  const borderRadius = useSharedValue(24);
  const progress = useSharedValue(0);

  const expand = () => {
    height.value = withSpring(maxHeight, springConfigs.default);
    borderRadius.value = withTiming(0, timingConfigs.default);
    progress.value = withTiming(1, timingConfigs.default);
  };

  const collapse = () => {
    height.value = withSpring(minHeight, springConfigs.default);
    borderRadius.value = withTiming(24, timingConfigs.default);
    progress.value = withTiming(0, timingConfigs.default);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    height: height.value,
    borderTopLeftRadius: borderRadius.value,
    borderTopRightRadius: borderRadius.value,
  }));

  return { animatedStyle, expand, collapse, progress };
};
