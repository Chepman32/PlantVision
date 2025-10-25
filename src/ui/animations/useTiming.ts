import { useSharedValue, withTiming, Easing, WithTimingConfig } from 'react-native-reanimated';

// Timing configurations based on SDD Motion Specifications (220–360ms)
export const timingConfigs = {
  fast: {
    duration: 220,
    easing: Easing.out(Easing.cubic),
  } as WithTimingConfig,

  default: {
    duration: 260,
    easing: Easing.out(Easing.cubic),
  } as WithTimingConfig,

  slow: {
    duration: 360,
    easing: Easing.out(Easing.cubic),
  } as WithTimingConfig,

  linear: {
    duration: 260,
    easing: Easing.linear,
  } as WithTimingConfig,
} as const;

export const easings = {
  linear: Easing.linear,
  ease: Easing.ease,
  easeIn: Easing.in(Easing.ease),
  easeOut: Easing.out(Easing.ease),
  easeInOut: Easing.inOut(Easing.ease),
  cubicIn: Easing.in(Easing.cubic),
  cubicOut: Easing.out(Easing.cubic),
  cubicInOut: Easing.inOut(Easing.cubic),
  bezier: Easing.bezier(0.25, 0.1, 0.25, 1),
} as const;

export const useTimingValue = (initialValue: number = 0) => {
  return useSharedValue(initialValue);
};

export const animateTiming = (
  value: number,
  config: WithTimingConfig = timingConfigs.default
) => {
  'worklet';
  return withTiming(value, config);
};
