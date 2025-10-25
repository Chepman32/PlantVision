import { useSharedValue, withSpring, WithSpringConfig } from 'react-native-reanimated';

// Spring configurations based on SDD Motion Specifications
export const springConfigs = {
  gentle: {
    stiffness: 180,
    damping: 22,
    mass: 1,
  } as WithSpringConfig,

  default: {
    stiffness: 240,
    damping: 18,
    mass: 1,
  } as WithSpringConfig,

  snappy: {
    stiffness: 320,
    damping: 14,
    mass: 1,
  } as WithSpringConfig,

  bouncy: {
    stiffness: 200,
    damping: 12,
    mass: 1,
  } as WithSpringConfig,
} as const;

export const useSpringValue = (initialValue: number = 0) => {
  return useSharedValue(initialValue);
};

export const animateSpring = (
  value: number,
  config: WithSpringConfig = springConfigs.default
) => {
  'worklet';
  return withSpring(value, config);
};
