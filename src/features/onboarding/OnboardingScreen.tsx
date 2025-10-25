import React, { useRef, useState } from 'react';
import { View, StyleSheet, Dimensions, FlatList, ViewToken } from 'react-native';
import Animated, {
  useAnimatedStyle,
  interpolate,
  Extrapolate,
  useSharedValue,
} from 'react-native-reanimated';
import { Text, Button } from '@/ui/components';
import { colors, spacing } from '@/ui/tokens';
import { useUIStore } from '@/store';
import { useNavigation } from '@react-navigation/native';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  emoji: string;
  backgroundColor: string;
}

const slides: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Identify Plants Instantly',
    description: 'Snap a photo and get instant identification with AI-powered recognition.',
    emoji: '📸',
    backgroundColor: colors.primary[50],
  },
  {
    id: '2',
    title: 'Build Your Garden',
    description: 'Track your plants, add notes, and never forget to water them again.',
    emoji: '🪴',
    backgroundColor: colors.secondary[50],
  },
  {
    id: '3',
    title: 'Care Made Easy',
    description: 'Get personalized care tips and smart reminders for each plant.',
    emoji: '💚',
    backgroundColor: colors.success + '20',
  },
  {
    id: '4',
    title: 'Works Offline',
    description: 'All features work without internet. Your data stays private and local.',
    emoji: '🔒',
    backgroundColor: colors.info + '20',
  },
];

/**
 * Onboarding Flow
 * First-time user experience with swipeable slides
 */
export const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation();
  const { completeOnboarding } = useUIStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const scrollX = useSharedValue(0);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0) {
        setCurrentIndex(viewableItems[0].index || 0);
      }
    }
  ).current;

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      completeOnboarding();
      navigation.navigate('Camera' as never);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigation.navigate('Camera' as never);
  };

  const renderSlide = ({ item, index }: { item: OnboardingSlide; index: number }) => {
    return (
      <View
        style={[styles.slide, { backgroundColor: item.backgroundColor }]}
      >
        <Text variant="displayLarge" style={styles.emoji}>
          {item.emoji}
        </Text>
        <Text variant="displayMedium" style={styles.title}>
          {item.title}
        </Text>
        <Text variant="bodyLarge" color={colors.text.secondary.light} style={styles.description}>
          {item.description}
        </Text>
      </View>
    );
  };

  const renderPagination = () => {
    return (
      <View style={styles.pagination}>
        {slides.map((_, index) => {
          const dotStyle = useAnimatedStyle(() => {
            const inputRange = [
              (index - 1) * SCREEN_WIDTH,
              index * SCREEN_WIDTH,
              (index + 1) * SCREEN_WIDTH,
            ];

            const width = interpolate(
              scrollX.value,
              inputRange,
              [8, 24, 8],
              Extrapolate.CLAMP
            );

            const opacity = interpolate(
              scrollX.value,
              inputRange,
              [0.3, 1, 0.3],
              Extrapolate.CLAMP
            );

            return {
              width,
              opacity,
            };
          });

          return (
            <Animated.View
              key={index}
              style={[styles.dot, dotStyle]}
            />
          );
        })}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={slides}
        renderItem={renderSlide}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        onScroll={(event) => {
          scrollX.value = event.nativeEvent.contentOffset.x;
        }}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 50 }}
      />

      {renderPagination()}

      <View style={styles.footer}>
        <Button
          title="Skip"
          onPress={handleSkip}
          variant="ghost"
          style={styles.skipButton}
        />
        <Button
          title={currentIndex === slides.length - 1 ? 'Get Started' : 'Next'}
          onPress={handleNext}
          variant="primary"
          style={styles.nextButton}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.light,
  },
  slide: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT - 200,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing[8],
  },
  emoji: {
    fontSize: 100,
    marginBottom: spacing[8],
  },
  title: {
    textAlign: 'center',
    marginBottom: spacing[4],
  },
  description: {
    textAlign: 'center',
    maxWidth: 300,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing[6],
  },
  dot: {
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary[600],
    marginHorizontal: spacing[1],
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing[6],
    paddingBottom: spacing[8],
  },
  skipButton: {
    flex: 1,
    marginRight: spacing[4],
  },
  nextButton: {
    flex: 2,
  },
});
