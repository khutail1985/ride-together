import React from 'react';
import { View, StyleSheet, Pressable, Switch } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'Profile'>;

export default function ProfileScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const { user, signOut, updateRole } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  const handleToggleRole = async () => {
    const newRole = user?.role === 'driver' ? 'rider' : 'driver';
    await updateRole(newRole);
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={[styles.avatar, { backgroundColor: theme.backgroundDefault }]}>
            <Feather name="user" size={48} color={theme.textSecondary} />
          </View>
          <ThemedText type="h3" style={styles.name}>
            {user?.name || 'User'}
          </ThemedText>
          <ThemedText type="body" style={[styles.phone, { color: theme.textSecondary }]}>
            +91 {user?.phone || '9876543210'}
          </ThemedText>
        </View>

        <View style={[styles.roleCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
          <View style={styles.roleContent}>
            <View>
              <ThemedText type="body" style={styles.roleLabel}>
                I'm using the app as
              </ThemedText>
              <ThemedText type="h4" style={{ color: theme.primary }}>
                {user?.role === 'driver' ? 'Driver' : 'Rider'}
              </ThemedText>
            </View>
            <Switch
              value={user?.role === 'driver'}
              onValueChange={handleToggleRole}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {user?.role === 'driver' && (
          <Pressable
            style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
            onPress={() => navigation.navigate('MyVehicles')}
          >
            <Feather name="truck" size={20} color={theme.text} />
            <ThemedText type="body" style={styles.menuText}>
              My Vehicles
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        )}

        <Pressable
          style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          onPress={() => navigation.navigate('Wallet')}
        >
          <Feather name="credit-card" size={20} color={theme.text} />
          <ThemedText type="body" style={styles.menuText}>
            Wallet
          </ThemedText>
          <Feather name="chevron-right" size={20} color={theme.textSecondary} />
        </Pressable>

        <Pressable
          style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
        >
          <Feather name="gift" size={20} color={theme.text} />
          <ThemedText type="body" style={styles.menuText}>
            Refer & Earn
          </ThemedText>
          <Feather name="chevron-right" size={20} color={theme.textSecondary} />
        </Pressable>

        <View style={styles.section}>
          <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            SETTINGS
          </ThemedText>
          <Pressable style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <Feather name="globe" size={20} color={theme.text} />
            <ThemedText type="body" style={styles.menuText}>
              Language
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
          <Pressable style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <Feather name="bell" size={20} color={theme.text} />
            <ThemedText type="body" style={styles.menuText}>
              Notifications
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText type="small" style={[styles.sectionTitle, { color: theme.textSecondary }]}>
            LEGAL
          </ThemedText>
          <Pressable style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <Feather name="file-text" size={20} color={theme.text} />
            <ThemedText type="body" style={styles.menuText}>
              Terms & Conditions
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
          <Pressable style={[styles.menuItem, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
            <Feather name="shield" size={20} color={theme.text} />
            <ThemedText type="body" style={styles.menuText}>
              Privacy Policy
            </ThemedText>
            <Feather name="chevron-right" size={20} color={theme.textSecondary} />
          </Pressable>
        </View>

        <Pressable
          style={[styles.logoutButton, { backgroundColor: theme.error }]}
          onPress={handleLogout}
        >
          <Feather name="log-out" size={20} color="#FFFFFF" />
          <ThemedText type="body" style={styles.logoutText}>
            Logout
          </ThemedText>
        </Pressable>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing['3xl'],
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  name: {
    marginBottom: Spacing.xs,
  },
  phone: {
    marginBottom: Spacing.md,
  },
  roleCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  roleContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  roleLabel: {
    marginBottom: Spacing.xs,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  menuText: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.full,
    marginTop: Spacing['3xl'],
  },
  logoutText: {
    color: '#FFFFFF',
    fontWeight: '600',
    marginLeft: Spacing.sm,
  },
});
