import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Canvas, Circle, vec, Group, BlendMode, Blur } from '@shopify/react-native-skia';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSequence,
  Easing,
  useDerivedValue,
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface Particle {
  x: number;
  y: number;
  radius: number;
  targetX: number;
  targetY: number;
  delay: number;
  color: string;
}

interface ParticleSystemProps {
  particleCount?: number;
  colors?: string[];
  onComplete?: () => void;
}

/**
 * Particle System for Splash Screen
 * SDD Section 4.1: Seed → sprout → leaf mark with 160-240 particles
 * Physics-based scatter then reassemble
 */
export const ParticleSystem: React.FC<ParticleSystemProps> = ({
  particleCount = 200,
  colors = ['#2E7D32', '#7CB342', '#4CAF50', '#66BB6A', '#81C784'],
  onComplete,
}) => {
  const progress = useSharedValue(0);
  const [particles, setParticles] = React.useState<Particle[]>([]);

  // Generate particles in formation pattern
  useEffect(() => {
    const centerX = SCREEN_WIDTH / 2;
    const centerY = SCREEN_HEIGHT / 2;

    // Create leaf/sprout formation
    const newParticles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 4; // Multiple spirals
      const radius = (i / particleCount) * 60; // Spiral outward

      const formationX = centerX + Math.cos(angle) * radius;
      const formationY = centerY + Math.sin(angle) * radius;

      // Random scatter position
      const scatterAngle = Math.random() * Math.PI * 2;
      const scatterDistance = 100 + Math.random() * 300;
      const scatterX = centerX + Math.cos(scatterAngle) * scatterDistance;
      const scatterY = centerY + Math.sin(scatterAngle) * scatterDistance;

      newParticles.push({
        x: scatterX,
        y: scatterY,
        radius: 2 + Math.random() * 4,
        targetX: formationX,
        targetY: formationY,
        delay: Math.random() * 400,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    setParticles(newParticles);

    // Animate assembly
    progress.value = withDelay(
      200,
      withSequence(
        withTiming(1, {
          duration: 1200,
          easing: Easing.out(Easing.cubic),
        }),
        withTiming(1, { duration: 600 }),
        withTiming(0, {
          duration: 400,
          easing: Easing.in(Easing.cubic),
        })
      )
    );

    // Trigger completion callback
    setTimeout(() => {
      if (onComplete) onComplete();
    }, 2200);
  }, []);

  return (
    <View style={styles.container}>
      <Canvas style={styles.canvas}>
        <Group blendMode="screen">
          {particles.map((particle, index) => {
            const x = useDerivedValue(() => {
              const t = Math.max(0, Math.min(1, progress.value));
              return particle.x + (particle.targetX - particle.x) * t;
            }, [progress]);

            const y = useDerivedValue(() => {
              const t = Math.max(0, Math.min(1, progress.value));
              return particle.y + (particle.targetY - particle.y) * t;
            }, [progress]);

            const opacity = useDerivedValue(() => {
              return progress.value;
            }, [progress]);

            return (
              <Circle
                key={index}
                cx={x}
                cy={y}
                r={particle.radius}
                color={particle.color}
                opacity={opacity}
              >
                <Blur blur={1} />
              </Circle>
            );
          })}
        </Group>
      </Canvas>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
  canvas: {
    flex: 1,
  },
});
