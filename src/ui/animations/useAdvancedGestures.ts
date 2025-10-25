import { useSharedValue, useAnimatedGestureHandler, runOnJS } from 'react-native-reanimated';
import { Gesture, GestureType } from 'react-native-gesture-handler';
import * as Haptics from 'react-native-haptic-feedback';

/**
 * Advanced Gesture System
 * Implements all gesture types from SDD with haptic feedback
 */

export interface GestureConfig {
  onStart?: () => void;
  onUpdate?: (event: any) => void;
  onEnd?: () => void;
  hapticOnStart?: boolean;
  hapticOnEnd?: boolean;
}

/**
 * Tap gesture with haptic feedback
 */
export const useTapGesture = (
  onTap?: () => void,
  config?: { numberOfTaps?: number; haptic?: boolean }
) => {
  const gesture = Gesture.Tap()
    .numberOfTaps(config?.numberOfTaps || 1)
    .onStart(() => {
      if (config?.haptic) {
        runOnJS(Haptics.trigger)('impactLight');
      }
    })
    .onEnd(() => {
      if (onTap) {
        runOnJS(onTap)();
      }
    });

  return gesture;
};

/**
 * Double tap gesture
 */
export const useDoubleTapGesture = (onDoubleTap?: () => void) => {
  return useTapGesture(onDoubleTap, { numberOfTaps: 2, haptic: true });
};

/**
 * Long press gesture with configurable duration
 */
export const useLongPressGesture = (
  onLongPress?: () => void,
  minDuration: number = 500
) => {
  const gesture = Gesture.LongPress()
    .minDuration(minDuration)
    .onStart(() => {
      runOnJS(Haptics.trigger)('impactMedium');
      if (onLongPress) {
        runOnJS(onLongPress)();
      }
    });

  return gesture;
};

/**
 * Pan gesture with translation tracking
 */
export const usePanGestureAdvanced = (config: GestureConfig = {}) => {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onStart((event) => {
      startX.value = translateX.value;
      startY.value = translateY.value;
      if (config.hapticOnStart) {
        runOnJS(Haptics.trigger)('impactLight');
      }
      if (config.onStart) {
        runOnJS(config.onStart)();
      }
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
      if (config.onUpdate) {
        config.onUpdate(event);
      }
    })
    .onEnd(() => {
      if (config.hapticOnEnd) {
        runOnJS(Haptics.trigger)('impactLight');
      }
      if (config.onEnd) {
        runOnJS(config.onEnd)();
      }
    });

  return { gesture, translateX, translateY };
};

/**
 * Fling gesture for swipe-to-dismiss
 */
export const useFlingGesture = (
  direction: 'left' | 'right' | 'up' | 'down',
  onFling?: () => void
) => {
  const directionMap = {
    left: Gesture.Fling().direction(1), // LEFT
    right: Gesture.Fling().direction(2), // RIGHT
    up: Gesture.Fling().direction(4), // UP
    down: Gesture.Fling().direction(8), // DOWN
  };

  const gesture = directionMap[direction].onEnd(() => {
    runOnJS(Haptics.trigger)('impactMedium');
    if (onFling) {
      runOnJS(onFling)();
    }
  });

  return gesture;
};

/**
 * Pinch gesture for zoom
 */
export const usePinchGestureAdvanced = (
  minScale: number = 1,
  maxScale: number = 10
) => {
  const scale = useSharedValue(1);
  const focalX = useSharedValue(0);
  const focalY = useSharedValue(0);
  const baseScale = useSharedValue(1);

  const gesture = Gesture.Pinch()
    .onStart((event) => {
      focalX.value = event.focalX;
      focalY.value = event.focalY;
      runOnJS(Haptics.trigger)('impactLight');
    })
    .onUpdate((event) => {
      const newScale = baseScale.value * event.scale;
      scale.value = Math.max(minScale, Math.min(newScale, maxScale));
    })
    .onEnd(() => {
      baseScale.value = scale.value;
    });

  const reset = () => {
    scale.value = 1;
    baseScale.value = 1;
  };

  return { gesture, scale, focalX, focalY, reset };
};

/**
 * Rotation gesture
 */
export const useRotationGesture = () => {
  const rotation = useSharedValue(0);
  const savedRotation = useSharedValue(0);

  const gesture = Gesture.Rotation()
    .onUpdate((event) => {
      rotation.value = savedRotation.value + event.rotation;
    })
    .onEnd(() => {
      savedRotation.value = rotation.value;
    });

  return { gesture, rotation };
};

/**
 * Simultaneous pan and pinch for image viewer
 */
export const useImageViewerGestures = () => {
  const { gesture: panGesture, translateX, translateY } = usePanGestureAdvanced();
  const { gesture: pinchGesture, scale, reset: resetZoom } = usePinchGestureAdvanced();

  const composedGesture = Gesture.Simultaneous(panGesture, pinchGesture);

  const reset = () => {
    translateX.value = 0;
    translateY.value = 0;
    resetZoom();
  };

  return {
    gesture: composedGesture,
    translateX,
    translateY,
    scale,
    reset,
  };
};

/**
 * Edge swipe gesture for back navigation
 */
export const useEdgeSwipeGesture = (
  edge: 'left' | 'right',
  onSwipe?: () => void
) => {
  const translateX = useSharedValue(0);
  const threshold = 100;

  const gesture = Gesture.Pan()
    .activeOffsetX(edge === 'left' ? [10, 999] : [-999, -10])
    .onUpdate((event) => {
      if (edge === 'left' && event.translationX > 0) {
        translateX.value = event.translationX;
      } else if (edge === 'right' && event.translationX < 0) {
        translateX.value = event.translationX;
      }
    })
    .onEnd((event) => {
      const shouldTrigger =
        (edge === 'left' && event.translationX > threshold) ||
        (edge === 'right' && event.translationX < -threshold);

      if (shouldTrigger) {
        runOnJS(Haptics.trigger)('impactMedium');
        if (onSwipe) {
          runOnJS(onSwipe)();
        }
      }
      translateX.value = 0;
    });

  return { gesture, translateX };
};

/**
 * Hold gesture (continuous press)
 */
export const useHoldGesture = (
  onHoldStart?: () => void,
  onHoldEnd?: () => void
) => {
  const isHolding = useSharedValue(false);

  const gesture = Gesture.LongPress()
    .minDuration(300)
    .onStart(() => {
      isHolding.value = true;
      runOnJS(Haptics.trigger)('impactMedium');
      if (onHoldStart) {
        runOnJS(onHoldStart)();
      }
    })
    .onFinalize(() => {
      isHolding.value = false;
      if (onHoldEnd) {
        runOnJS(onHoldEnd)();
      }
    });

  return { gesture, isHolding };
};

/**
 * Hover gesture (for accessibility)
 */
export const useHoverGesture = (config: GestureConfig = {}) => {
  const isHovered = useSharedValue(false);

  // Note: Hover is primarily for web/desktop, mobile uses long-press
  const gesture = Gesture.LongPress()
    .minDuration(100)
    .onStart(() => {
      isHovered.value = true;
      if (config.onStart) {
        runOnJS(config.onStart)();
      }
    })
    .onFinalize(() => {
      isHovered.value = false;
      if (config.onEnd) {
        runOnJS(config.onEnd)();
      }
    });

  return { gesture, isHovered };
};

/**
 * Scroll gesture with momentum
 */
export const useScrollGesture = (
  onScroll?: (scrollY: number) => void
) => {
  const scrollY = useSharedValue(0);
  const velocity = useSharedValue(0);

  const gesture = Gesture.Pan()
    .onUpdate((event) => {
      scrollY.value -= event.translationY;
      velocity.value = event.velocityY;
      if (onScroll) {
        runOnJS(onScroll)(scrollY.value);
      }
    });

  return { gesture, scrollY, velocity };
};
