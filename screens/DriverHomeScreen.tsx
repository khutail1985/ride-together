import React, { useState } from 'react';
import { View, StyleSheet, Pressable, TextInput } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'DriverHome'>;

export default function DriverHomeScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const [activeTab, setActiveTab] = useState<'route' | 'details'>('route');
  const [seats, setSeats] = useState('4');
  const [price, setPrice] = useState('');
  const [instantBooking, setInstantBooking] = useState(true);

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <View style={[styles.tabContainer, { backgroundColor: theme.backgroundDefault }]}>
          <Pressable
            style={[
              styles.tab,
              activeTab === 'route' && { backgroundColor: theme.primary },
            ]}
            onPress={() => setActiveTab('route')}
          >
            <ThemedText
              type="body"
              style={{ color: activeTab === 'route' ? '#FFFFFF' : theme.text, fontWeight: '600' }}
            >
              Route
            </ThemedText>
          </Pressable>
          <Pressable
            style={[
              styles.tab,
              activeTab === 'details' && { backgroundColor: theme.primary },
            ]}
            onPress={() => setActiveTab('details')}
          >
            <ThemedText
              type="body"
              style={{ color: activeTab === 'details' ? '#FFFFFF' : theme.text, fontWeight: '600' }}
            >
              Details
            </ThemedText>
          </Pressable>
        </View>

        {activeTab === 'route' ? (
          <View>
            <Pressable style={[styles.inputBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <View style={[styles.iconCircle, { backgroundColor: theme.success }]}>
                <View style={styles.iconDot} />
              </View>
              <View style={styles.inputContent}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Source
                </ThemedText>
                <ThemedText type="body">Select pickup location</ThemedText>
              </View>
            </Pressable>

            <Pressable style={[styles.inputBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <View style={[styles.iconCircle, { backgroundColor: theme.error }]}>
                <Feather name="map-pin" size={14} color="#FFFFFF" />
              </View>
              <View style={styles.inputContent}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Destination
                </ThemedText>
                <ThemedText type="body">Select drop location</ThemedText>
              </View>
            </Pressable>

            <Pressable style={[styles.inputBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <Feather name="plus-circle" size={20} color={theme.primary} />
              <ThemedText type="body" style={{ marginLeft: Spacing.md, color: theme.primary }}>
                Add stops (optional)
              </ThemedText>
            </Pressable>

            <Pressable style={[styles.inputBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <Feather name="calendar" size={20} color={theme.textSecondary} />
              <View style={[styles.inputContent, { marginLeft: Spacing.md }]}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Date & Time
                </ThemedText>
                <ThemedText type="body">Select when you'll travel</ThemedText>
              </View>
            </Pressable>

            <View style={[styles.mapPlaceholder, { backgroundColor: theme.backgroundDefault }]}>
              <Feather name="map" size={48} color={theme.textSecondary} />
              <ThemedText type="small" style={[styles.mapText, { color: theme.textSecondary }]}>
                Route will appear here
              </ThemedText>
            </View>
          </View>
        ) : (
          <View>
            <Pressable style={[styles.inputBox, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <Feather name="truck" size={20} color={theme.textSecondary} />
              <View style={[styles.inputContent, { marginLeft: Spacing.md }]}>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Vehicle
                </ThemedText>
                <ThemedText type="body">Select from My Vehicles</ThemedText>
              </View>
            </Pressable>

            <View style={styles.inputGroup}>
              <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
                Available Seats
              </ThemedText>
              <View style={[styles.seatsContainer, { backgroundColor: theme.backgroundDefault }]}>
                {[1, 2, 3, 4].map((num) => (
                  <Pressable
                    key={num}
                    style={[
                      styles.seatButton,
                      {
                        backgroundColor: seats === num.toString() ? theme.primary : theme.cardBackground,
                        borderColor: theme.border,
                      },
                    ]}
                    onPress={() => setSeats(num.toString())}
                  >
                    <ThemedText
                      type="body"
                      style={{ color: seats === num.toString() ? '#FFFFFF' : theme.text, fontWeight: '600' }}
                    >
                      {num}
                    </ThemedText>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.inputGroup}>
              <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
                Price per Seat
              </ThemedText>
              <TextInput
                style={[styles.priceInput, { backgroundColor: theme.backgroundDefault, color: theme.text }]}
                placeholder="₹ Enter price"
                placeholderTextColor={theme.textSecondary}
                keyboardType="numeric"
                value={price}
                onChangeText={setPrice}
              />
              <View style={[styles.priceGuide, { backgroundColor: theme.backgroundDefault }]}>
                <Feather name="info" size={16} color={theme.primary} />
                <ThemedText type="small" style={[styles.priceGuideText, { color: theme.textSecondary }]}>
                  Recommended: ₹150 - ₹200
                </ThemedText>
              </View>
            </View>

            <View style={styles.bookingTypeContainer}>
              <View style={styles.bookingHeader}>
                <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
                  Booking Type
                </ThemedText>
              </View>
              <View style={styles.bookingOptions}>
                <Pressable
                  style={[
                    styles.bookingOption,
                    {
                      backgroundColor: instantBooking ? theme.primary : theme.cardBackground,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => setInstantBooking(true)}
                >
                  <Feather name="zap" size={20} color={instantBooking ? '#FFFFFF' : theme.textSecondary} />
                  <ThemedText
                    type="small"
                    style={{ color: instantBooking ? '#FFFFFF' : theme.text, marginLeft: Spacing.xs }}
                  >
                    Instant Book
                  </ThemedText>
                </Pressable>
                <Pressable
                  style={[
                    styles.bookingOption,
                    {
                      backgroundColor: !instantBooking ? theme.primary : theme.cardBackground,
                      borderColor: theme.border,
                    },
                  ]}
                  onPress={() => setInstantBooking(false)}
                >
                  <Feather name="check-circle" size={20} color={!instantBooking ? '#FFFFFF' : theme.textSecondary} />
                  <ThemedText
                    type="small"
                    style={{ color: !instantBooking ? '#FFFFFF' : theme.text, marginLeft: Spacing.xs }}
                  >
                    Manual Approval
                  </ThemedText>
                </Pressable>
              </View>
            </View>
          </View>
        )}

        <Button style={styles.publishButton}>
          Publish Ride
        </Button>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  tabContainer: {
    flexDirection: 'row',
    borderRadius: BorderRadius.xs,
    padding: 4,
    marginBottom: Spacing.xl,
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFFFFF',
  },
  inputContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  mapPlaceholder: {
    height: 200,
    borderRadius: BorderRadius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  mapText: {
    marginTop: Spacing.md,
  },
  inputGroup: {
    marginBottom: Spacing.xl,
  },
  label: {
    marginBottom: Spacing.sm,
    fontWeight: '500',
  },
  seatsContainer: {
    flexDirection: 'row',
    gap: Spacing.md,
    padding: Spacing.sm,
    borderRadius: BorderRadius.xs,
  },
  seatButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  priceInput: {
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
    fontSize: 16,
  },
  priceGuide: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
    marginTop: Spacing.sm,
  },
  priceGuideText: {
    marginLeft: Spacing.sm,
  },
  bookingTypeContainer: {
    marginBottom: Spacing.xl,
  },
  bookingHeader: {
    marginBottom: Spacing.sm,
  },
  bookingOptions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  bookingOption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xs,
    borderWidth: 1,
  },
  publishButton: {
    marginTop: Spacing.xl,
  },
});
