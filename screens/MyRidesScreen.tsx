import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'MyRides'>;

export default function MyRidesScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [filter, setFilter] = useState<'active' | 'upcoming' | 'completed'>('active');

  const rides = [
    {
      id: '1',
      from: 'Connaught Place',
      to: 'Gurgaon',
      date: 'Today, 5:30 PM',
      seats: 3,
      price: 180,
      status: 'active',
    },
    {
      id: '2',
      from: 'Noida Sector 62',
      to: 'Delhi Airport',
      date: 'Tomorrow, 8:00 AM',
      seats: 2,
      price: 250,
      status: 'upcoming',
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.filterContainer, { backgroundColor: theme.backgroundDefault }]}>
          {(['active', 'upcoming', 'completed'] as const).map((f) => (
            <Pressable
              key={f}
              style={[
                styles.filterButton,
                filter === f && { backgroundColor: theme.primary },
              ]}
              onPress={() => setFilter(f)}
            >
              <ThemedText
                type="small"
                style={{ color: filter === f ? '#FFFFFF' : theme.text, fontWeight: '600' }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        {rides.map((ride) => (
          <Pressable
            key={ride.id}
            style={[styles.rideCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
            onPress={() => navigation.navigate('RideDetails', { rideId: ride.id })}
          >
            <View style={styles.rideHeader}>
              <View style={[styles.statusBadge, { backgroundColor: theme.success }]}>
                <ThemedText type="small" style={styles.statusText}>
                  {user?.role === 'driver' ? 'Offering' : 'Booked'}
                </ThemedText>
              </View>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                {ride.date}
              </ThemedText>
            </View>

            <View style={styles.routeContainer}>
              <View style={styles.routeLine}>
                <View style={[styles.routeDot, { backgroundColor: theme.success }]} />
                <View style={[styles.routePath, { backgroundColor: theme.border }]} />
                <View style={[styles.routeDot, { backgroundColor: theme.error }]} />
              </View>
              <View style={styles.routeDetails}>
                <View style={styles.location}>
                  <ThemedText type="body" style={styles.locationName}>
                    {ride.from}
                  </ThemedText>
                </View>
                <View style={styles.location}>
                  <ThemedText type="body" style={styles.locationName}>
                    {ride.to}
                  </ThemedText>
                </View>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <View style={styles.rideFooter}>
              <View style={styles.rideInfo}>
                <Feather name="users" size={16} color={theme.textSecondary} />
                <ThemedText type="small" style={[styles.infoText, { color: theme.textSecondary }]}>
                  {ride.seats} seats
                </ThemedText>
              </View>
              <ThemedText type="body" style={styles.price}>
                ₹{ride.price}
              </ThemedText>
            </View>
          </Pressable>
        ))}

        {rides.length === 0 && (
          <View style={styles.emptyState}>
            <Feather name="inbox" size={64} color={theme.textSecondary} />
            <ThemedText type="h4" style={[styles.emptyTitle, { color: theme.textSecondary }]}>
              No rides yet
            </ThemedText>
            <ThemedText type="body" style={[styles.emptyText, { color: theme.textSecondary }]}>
              {user?.role === 'driver' ? 'Start offering rides to passengers' : 'Search for rides to get started'}
            </ThemedText>
          </View>
        )}
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  filterContainer: {
    flexDirection: 'row',
    borderRadius: BorderRadius.xs,
    padding: 4,
    marginBottom: Spacing.xl,
  },
  filterButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
  },
  rideCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  rideHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  statusText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 12,
  },
  routeContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  routeLine: {
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  routePath: {
    width: 2,
    flex: 1,
    marginVertical: Spacing.xs,
  },
  routeDetails: {
    flex: 1,
    justifyContent: 'space-between',
  },
  location: {
    flex: 1,
  },
  locationName: {
    fontWeight: '600',
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  rideFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rideInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    marginLeft: Spacing.sm,
  },
  price: {
    fontWeight: '700',
    fontSize: 18,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: Spacing['5xl'],
  },
  emptyTitle: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.sm,
  },
  emptyText: {
    textAlign: 'center',
  },
});
