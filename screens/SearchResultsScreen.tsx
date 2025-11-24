import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'SearchResults'>;

export default function SearchResultsScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const [filter, setFilter] = useState<'price' | 'time' | 'instant'>('price');

  const rides = [
    {
      id: '1',
      driver: 'Raj Kumar',
      rating: 4.8,
      reviews: 120,
      verified: true,
      experience: 'Pro',
      tags: ['Clean Car', 'On Time', 'Safe Drive'],
      from: 'Connaught Place',
      to: 'Gurgaon',
      time: '5:30 PM',
      seats: 3,
      price: 180,
      instant: true,
    },
    {
      id: '2',
      driver: 'Priya Sharma',
      rating: 4.9,
      reviews: 85,
      verified: true,
      experience: 'Experienced',
      tags: ['Friendly', 'Clean Car', 'Punctual'],
      from: 'Connaught Place',
      to: 'Gurgaon',
      time: '6:00 PM',
      seats: 2,
      price: 200,
      instant: false,
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.filterChips}>
          <Pressable
            style={[
              styles.chip,
              {
                backgroundColor: filter === 'price' ? theme.primary : theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            onPress={() => setFilter('price')}
          >
            <ThemedText
              type="small"
              style={{ color: filter === 'price' ? '#FFFFFF' : theme.text, fontWeight: '600' }}
            >
              Price ↑
            </ThemedText>
          </Pressable>
          <Pressable
            style={[
              styles.chip,
              {
                backgroundColor: filter === 'time' ? theme.primary : theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            onPress={() => setFilter('time')}
          >
            <ThemedText
              type="small"
              style={{ color: filter === 'time' ? '#FFFFFF' : theme.text, fontWeight: '600' }}
            >
              Soonest
            </ThemedText>
          </Pressable>
          <Pressable
            style={[
              styles.chip,
              {
                backgroundColor: filter === 'instant' ? theme.primary : theme.backgroundDefault,
                borderColor: theme.border,
              },
            ]}
            onPress={() => setFilter('instant')}
          >
            <Feather
              name="zap"
              size={14}
              color={filter === 'instant' ? '#FFFFFF' : theme.text}
            />
            <ThemedText
              type="small"
              style={[
                styles.chipText,
                { color: filter === 'instant' ? '#FFFFFF' : theme.text, fontWeight: '600' },
              ]}
            >
              Instant Book
            </ThemedText>
          </Pressable>
        </View>

        {rides.map((ride) => (
          <Pressable
            key={ride.id}
            style={[styles.rideCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
            onPress={() => navigation.navigate('RideDetails', { rideId: ride.id })}
          >
            <View style={styles.driverHeader}>
              <View style={[styles.driverAvatar, { backgroundColor: theme.backgroundDefault }]}>
                <Feather name="user" size={24} color={theme.textSecondary} />
              </View>
              <View style={styles.driverInfo}>
                <View style={styles.nameRow}>
                  <ThemedText type="body" style={styles.driverName}>
                    {ride.driver}
                  </ThemedText>
                  {ride.verified && (
                    <View style={[styles.verifiedBadge, { backgroundColor: theme.success }]}>
                      <Feather name="check" size={12} color="#FFFFFF" />
                      <ThemedText type="small" style={styles.verifiedText}>
                        Verified
                      </ThemedText>
                    </View>
                  )}
                </View>
                <View style={styles.ratingRow}>
                  <Feather name="star" size={14} color="#FFA726" />
                  <ThemedText type="small" style={[styles.rating, { color: theme.textSecondary }]}>
                    {ride.rating} ({ride.reviews} reviews)
                  </ThemedText>
                  <View style={[styles.experienceBadge, { backgroundColor: theme.backgroundDefault }]}>
                    <ThemedText type="small" style={[styles.experienceText, { color: theme.primary }]}>
                      {ride.experience}
                    </ThemedText>
                  </View>
                </View>
              </View>
              {ride.instant && (
                <View style={[styles.instantBadge, { backgroundColor: theme.warning }]}>
                  <Feather name="zap" size={12} color="#FFFFFF" />
                </View>
              )}
            </View>

            <View style={styles.tags}>
              {ride.tags.map((tag, index) => (
                <View key={index} style={[styles.tag, { backgroundColor: theme.backgroundDefault }]}>
                  <ThemedText type="small" style={{ color: theme.textSecondary, fontSize: 12 }}>
                    {tag}
                  </ThemedText>
                </View>
              ))}
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.routeInfo}>
              <View style={styles.routeDetails}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  {ride.from} → {ride.to}
                </ThemedText>
                <ThemedText type="small" style={[styles.time, { color: theme.textSecondary }]}>
                  {ride.time}
                </ThemedText>
              </View>
              <View style={styles.priceRow}>
                <Feather name="users" size={16} color={theme.textSecondary} />
                <ThemedText type="small" style={[styles.seats, { color: theme.textSecondary }]}>
                  {ride.seats}
                </ThemedText>
                <ThemedText type="h4" style={styles.price}>
                  ₹{ride.price}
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
  filterChips: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  chipText: {
    marginLeft: Spacing.xs,
  },
  rideCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  driverHeader: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  driverInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  driverName: {
    fontWeight: '600',
    marginRight: Spacing.sm,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  verifiedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: 2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    marginLeft: Spacing.xs,
    marginRight: Spacing.md,
  },
  experienceBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  experienceText: {
    fontSize: 10,
    fontWeight: '600',
  },
  instantBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  tag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  routeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  routeDetails: {
    flex: 1,
  },
  time: {
    marginTop: Spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seats: {
    marginLeft: Spacing.xs,
    marginRight: Spacing.lg,
  },
  price: {
    fontWeight: '700',
  },
});
