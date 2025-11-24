import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'RiderHome'>;

export default function RiderHomeScreen({ navigation }: Props) {
  const { theme } = useTheme();

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText type="h3" style={styles.title}>
          Where are you going?
        </ThemedText>

        <Pressable style={[styles.searchBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <View style={styles.searchRow}>
            <View style={[styles.iconCircle, { backgroundColor: theme.success }]}>
              <View style={styles.iconDot} />
            </View>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              From (Current Location)
            </ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.searchRow}>
            <View style={[styles.iconCircle, { backgroundColor: theme.error }]}>
              <Feather name="map-pin" size={14} color="#FFFFFF" />
            </View>
            <ThemedText type="body" style={{ color: theme.textSecondary }}>
              To (Destination)
            </ThemedText>
          </View>

          <View style={[styles.divider, { backgroundColor: theme.border }]} />

          <View style={styles.searchRow}>
            <Feather name="calendar" size={20} color={theme.textSecondary} />
            <ThemedText type="body" style={{ color: theme.textSecondary, marginLeft: Spacing.md }}>
              Select Date & Time
            </ThemedText>
          </View>
        </Pressable>

        <Pressable
          style={[styles.searchButton, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('SearchResults')}
        >
          <Feather name="search" size={20} color="#FFFFFF" />
          <ThemedText type="body" style={styles.searchButtonText}>
            Search Rides
          </ThemedText>
        </Pressable>

        <ThemedText type="h4" style={styles.sectionTitle}>
          Recent Searches
        </ThemedText>

        {[1, 2, 3].map((item) => (
          <Pressable
            key={item}
            style={[styles.recentCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          >
            <View style={styles.recentRoute}>
              <View>
                <ThemedText type="body" style={styles.recentLocation}>
                  Connaught Place
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  New Delhi
                </ThemedText>
              </View>
              <Feather name="arrow-right" size={20} color={theme.textSecondary} />
              <View>
                <ThemedText type="body" style={styles.recentLocation}>
                  Gurgaon Cyber City
                </ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Gurgaon
                </ThemedText>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.xl,
  },
  searchBox: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  iconDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  divider: {
    height: 1,
    marginVertical: Spacing.lg,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: Spacing.buttonHeight,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing['3xl'],
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  recentCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  recentRoute: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  recentLocation: {
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
});
