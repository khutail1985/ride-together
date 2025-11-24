import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'Inbox'>;

export default function InboxScreen({ navigation }: Props) {
  const { theme } = useTheme();

  const messages = [
    {
      id: '1',
      title: 'Booking Confirmed',
      message: 'Your ride from Connaught Place to Gurgaon has been confirmed',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: '2',
      title: 'Driver on the way',
      message: 'Your driver will arrive in 10 minutes',
      time: '5 hours ago',
      unread: false,
    },
  ];

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        {messages.map((message) => (
          <Pressable
            key={message.id}
            style={[
              styles.messageCard,
              {
                backgroundColor: message.unread ? theme.backgroundDefault : theme.cardBackground,
                borderColor: theme.border,
              },
            ]}
          >
            <View style={styles.messageHeader}>
              <ThemedText type="body" style={styles.messageTitle}>
                {message.title}
              </ThemedText>
              {message.unread && <View style={[styles.unreadDot, { backgroundColor: theme.primary }]} />}
            </View>
            <ThemedText type="small" style={[styles.messageText, { color: theme.textSecondary }]}>
              {message.message}
            </ThemedText>
            <ThemedText type="small" style={[styles.messageTime, { color: theme.textSecondary }]}>
              {message.time}
            </ThemedText>
          </Pressable>
        ))}

        {messages.length === 0 && (
          <View style={styles.emptyState}>
            <Feather name="mail" size={64} color={theme.textSecondary} />
            <ThemedText type="h4" style={[styles.emptyTitle, { color: theme.textSecondary }]}>
              No messages yet
            </ThemedText>
            <ThemedText type="body" style={[styles.emptyText, { color: theme.textSecondary }]}>
              Notifications about your rides will appear here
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
  messageCard: {
    borderRadius: BorderRadius.sm,
    padding: Spacing.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  messageTitle: {
    fontWeight: '600',
    flex: 1,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginLeft: Spacing.sm,
  },
  messageText: {
    marginBottom: Spacing.sm,
  },
  messageTime: {
    fontSize: 12,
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
