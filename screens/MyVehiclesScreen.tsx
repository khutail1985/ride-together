import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'MyVehicles'>;

export default function MyVehiclesScreen({ navigation }: Props) {
  const { theme } = useTheme();

  const vehicles = [
    {
      id: '1',
      name: 'Honda City',
      number: 'DL 01 AB 1234',
      verified: true,
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={[styles.warningBanner, { backgroundColor: theme.error }]}>
          <Feather name="alert-triangle" size={20} color="#FFFFFF" />
          <ThemedText type="small" style={styles.warningText}>
            Fraudulent documents will result in legal action
          </ThemedText>
        </View>

        {vehicles.map((vehicle) => (
          <View
            key={vehicle.id}
            style={[styles.vehicleCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          >
            <View style={styles.vehicleHeader}>
              <View style={[styles.vehicleIcon, { backgroundColor: theme.backgroundDefault }]}>
                <Feather name="truck" size={24} color={theme.text} />
              </View>
              <View style={styles.vehicleInfo}>
                <ThemedText type="body" style={styles.vehicleName}>
                  {vehicle.name}
                </ThemedText>
                <ThemedText type="small" style={[styles.vehicleNumber, { color: theme.textSecondary }]}>
                  {vehicle.number}
                </ThemedText>
              </View>
              {vehicle.verified && (
                <View style={[styles.verifiedBadge, { backgroundColor: theme.success }]}>
                  <Feather name="check" size={14} color="#FFFFFF" />
                  <ThemedText type="small" style={styles.verifiedText}>
                    Verified
                  </ThemedText>
                </View>
              )}
            </View>

            <View style={[styles.divider, { backgroundColor: theme.border }]} />

            <ThemedText type="small" style={[styles.documentsTitle, { color: theme.textSecondary }]}>
              DOCUMENTS
            </ThemedText>

            <View style={styles.documentsList}>
              {['Registration Certificate (RC)', 'Pollution Certificate (PUC)', 'Driving License (DL)'].map((doc, index) => (
                <View key={index} style={[styles.documentItem, { backgroundColor: theme.backgroundDefault }]}>
                  <Feather name="file-text" size={16} color={theme.text} />
                  <ThemedText type="small" style={styles.documentName}>
                    {doc}
                  </ThemedText>
                  <View style={[styles.statusBadge, { backgroundColor: theme.success }]}>
                    <ThemedText type="small" style={styles.statusText}>
                      Verified
                    </ThemedText>
                  </View>
                </View>
              ))}
            </View>
          </View>
        ))}

        <Button
          style={styles.addButton}
          onPress={() => navigation.navigate('AddVehicle')}
        >
          Add New Vehicle
        </Button>

        <ThemedText type="small" style={[styles.hint, { color: theme.textSecondary }]}>
          Tip: All documents must be clear and readable. Use auto-spacing format for vehicle numbers (e.g., DL 01 AB 1234)
        </ThemedText>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.xl,
  },
  warningText: {
    color: '#FFFFFF',
    marginLeft: Spacing.md,
    flex: 1,
  },
  vehicleCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  vehicleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  vehicleIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  vehicleInfo: {
    flex: 1,
  },
  vehicleName: {
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  vehicleNumber: {
    fontSize: 12,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  verifiedText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  divider: {
    height: 1,
    marginBottom: Spacing.lg,
  },
  documentsTitle: {
    fontWeight: '600',
    marginBottom: Spacing.md,
    fontSize: 12,
  },
  documentsList: {
    gap: Spacing.sm,
  },
  documentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.xs,
  },
  documentName: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.xs,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '600',
  },
  addButton: {
    marginTop: Spacing.xl,
    marginBottom: Spacing.lg,
  },
  hint: {
    textAlign: 'center',
    lineHeight: 20,
  },
});
