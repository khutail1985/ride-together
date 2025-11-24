import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { Button } from '@/components/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'Wallet'>;

export default function WalletScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const { user } = useAuth();

  const transactions = [
    {
      id: '1',
      type: 'credit',
      amount: 500,
      description: 'Digital payment cashback',
      date: 'Today, 2:30 PM',
    },
    {
      id: '2',
      type: 'debit',
      amount: 180,
      description: 'Ride payment - Connaught Place to Gurgaon',
      date: 'Yesterday, 5:45 PM',
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        {user?.role === 'driver' ? (
          <View>
            <View style={[styles.balanceCard, { backgroundColor: theme.success, borderColor: theme.border }]}>
              <ThemedText type="small" style={styles.balanceLabel}>
                Earning Balance
              </ThemedText>
              <ThemedText type="h1" style={styles.balanceAmount}>
                ₹2,450
              </ThemedText>
            </View>

            <View style={[styles.commissionCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
              <View style={styles.commissionHeader}>
                <ThemedText type="body" style={{ fontWeight: '600' }}>
                  Commission Due
                </ThemedText>
                <ThemedText type="h4" style={{ color: theme.error }}>
                  ₹490
                </ThemedText>
              </View>
              <ThemedText type="small" style={[styles.commissionNote, { color: theme.textSecondary }]}>
                20% commission on last 5 rides
              </ThemedText>
            </View>

            <Button style={styles.withdrawButton}>
              Withdraw Earnings
            </Button>
          </View>
        ) : (
          <View>
            <View style={[styles.balanceCard, { backgroundColor: theme.primary, borderColor: theme.border }]}>
              <ThemedText type="small" style={styles.balanceLabel}>
                Wallet Balance
              </ThemedText>
              <ThemedText type="h1" style={styles.balanceAmount}>
                ₹800
              </ThemedText>
            </View>

            <View style={[styles.cashbackCard, { backgroundColor: theme.success, borderColor: theme.border }]}>
              <Feather name="gift" size={24} color="#FFFFFF" />
              <View style={styles.cashbackInfo}>
                <ThemedText type="body" style={styles.cashbackLabel}>
                  Pending Cashback
                </ThemedText>
                <ThemedText type="h4" style={styles.cashbackAmount}>
                  ₹50
                </ThemedText>
              </View>
            </View>

            <Button style={styles.addMoneyButton}>
              Add Money to Wallet
            </Button>
          </View>
        )}

        <ThemedText type="h4" style={styles.sectionTitle}>
          Recent Transactions
        </ThemedText>

        {transactions.map((transaction) => (
          <View
            key={transaction.id}
            style={[styles.transactionCard, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}
          >
            <View
              style={[
                styles.transactionIcon,
                {
                  backgroundColor:
                    transaction.type === 'credit' ? theme.success : theme.error,
                },
              ]}
            >
              <Feather
                name={transaction.type === 'credit' ? 'arrow-down-left' : 'arrow-up-right'}
                size={20}
                color="#FFFFFF"
              />
            </View>
            <View style={styles.transactionInfo}>
              <ThemedText type="body" style={styles.transactionDesc}>
                {transaction.description}
              </ThemedText>
              <ThemedText type="small" style={[styles.transactionDate, { color: theme.textSecondary }]}>
                {transaction.date}
              </ThemedText>
            </View>
            <ThemedText
              type="body"
              style={[
                styles.transactionAmount,
                {
                  color: transaction.type === 'credit' ? theme.success : theme.error,
                },
              ]}
            >
              {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
            </ThemedText>
          </View>
        ))}

        {transactions.length === 0 && (
          <View style={styles.emptyState}>
            <Feather name="credit-card" size={64} color={theme.textSecondary} />
            <ThemedText type="h4" style={[styles.emptyTitle, { color: theme.textSecondary }]}>
              No transactions yet
            </ThemedText>
            <ThemedText type="body" style={[styles.emptyText, { color: theme.textSecondary }]}>
              Your transaction history will appear here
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
  balanceCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.xl,
    borderWidth: 1,
    marginBottom: Spacing.lg,
  },
  balanceLabel: {
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: Spacing.sm,
  },
  balanceAmount: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  commissionCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  commissionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  commissionNote: {
    fontSize: 12,
  },
  cashbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.xl,
  },
  cashbackInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  cashbackLabel: {
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: Spacing.xs,
  },
  cashbackAmount: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  withdrawButton: {
    marginBottom: Spacing['3xl'],
  },
  addMoneyButton: {
    marginBottom: Spacing['3xl'],
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDesc: {
    marginBottom: Spacing.xs,
  },
  transactionDate: {
    fontSize: 12,
  },
  transactionAmount: {
    fontWeight: '700',
    fontSize: 16,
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
