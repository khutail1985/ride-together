import React, { useState, useRef } from 'react';
import { View, StyleSheet, Dimensions, Image, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { Spacing } from '@/constants/theme';
import { FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'Welcome'>;

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: '1',
    title: 'Share Your Ride',
    description: 'Save money and reduce traffic by sharing rides with fellow travelers',
    icon: 'users' as const,
  },
  {
    id: '2',
    title: 'Safe & Verified',
    description: 'All drivers are verified with document checks and ratings for your safety',
    icon: 'shield' as const,
  },
  {
    id: '3',
    title: 'Earn While You Drive',
    description: 'Turn your daily commute into earnings by offering rides to passengers',
    icon: 'trending-up' as const,
  },
];

export default function WelcomeScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate('PhoneAuth');
    }
  };

  const handleSkip = () => {
    navigation.navigate('PhoneAuth');
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <Pressable onPress={handleSkip} style={styles.skipButton}>
        <ThemedText type="body" style={{ color: theme.primary }}>
          Skip
        </ThemedText>
      </Pressable>

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => {
          const index = Math.round(event.nativeEvent.contentOffset.x / width);
          setCurrentIndex(index);
        }}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <View style={[styles.iconContainer, { backgroundColor: theme.backgroundDefault }]}>
              <Feather name={item.icon} size={64} color={theme.primary} />
            </View>
            <ThemedText type="h2" style={styles.title}>
              {item.title}
            </ThemedText>
            <ThemedText type="body" style={[styles.description, { color: theme.textSecondary }]}>
              {item.description}
            </ThemedText>
          </View>
        )}
        keyExtractor={(item) => item.id}
      />

      <View style={styles.footer}>
        <View style={styles.pagination}>
          {SLIDES.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                {
                  backgroundColor: index === currentIndex ? theme.primary : theme.border,
                  width: index === currentIndex ? 24 : 8,
                },
              ]}
            />
          ))}
        </View>

        <Button onPress={handleNext} style={styles.button}>
          {currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Next'}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  skipButton: {
    position: 'absolute',
    top: 60,
    right: Spacing.xl,
    zIndex: 1,
    padding: Spacing.sm,
  },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['3xl'],
  },
  iconContainer: {
    width: 140,
    height: 140,
    borderRadius: 70,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['3xl'],
  },
  title: {
    marginBottom: Spacing.lg,
    textAlign: 'center',
  },
  description: {
    textAlign: 'center',
    paddingHorizontal: Spacing.lg,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing['4xl'],
  },
  pagination: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  dot: {
    height: 8,
    borderRadius: 4,
  },
  button: {
    marginTop: Spacing.lg,
  },
});
