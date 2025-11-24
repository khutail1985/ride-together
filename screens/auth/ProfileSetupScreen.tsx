import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius } from '@/constants/theme';
import { Feather } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any, 'ProfileSetup'>;

export default function ProfileSetupScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const { signUp } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = async () => {
    if (name && acceptedTerms) {
      setIsLoading(true);
      try {
        await signUp({ phone: '9876543210', name, email });
      } catch (error) {
        console.error('Failed to complete setup:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <ThemedText type="h2" style={styles.title}>
          Complete Your Profile
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          Tell us a bit about yourself
        </ThemedText>

        <View style={[styles.photoPlaceholder, { backgroundColor: theme.backgroundDefault }]}>
          <Feather name="camera" size={32} color={theme.textSecondary} />
          <ThemedText type="small" style={[styles.photoText, { color: theme.textSecondary }]}>
            Add Profile Photo
          </ThemedText>
        </View>

        <View style={styles.form}>
          <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
            Full Name *
          </ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: theme.backgroundDefault, color: theme.text }]}
            placeholder="Enter your full name"
            placeholderTextColor={theme.textSecondary}
            value={name}
            onChangeText={setName}
          />

          <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
            Email (Optional)
          </ThemedText>
          <TextInput
            style={[styles.input, { backgroundColor: theme.backgroundDefault, color: theme.text }]}
            placeholder="your.email@example.com"
            placeholderTextColor={theme.textSecondary}
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />

          <ThemedText type="small" style={[styles.label, { color: theme.textSecondary }]}>
            Password (Optional)
          </ThemedText>
          <View style={[styles.passwordContainer, { backgroundColor: theme.backgroundDefault }]}>
            <TextInput
              style={[styles.passwordInput, { color: theme.text }]}
              placeholder="Create a password"
              placeholderTextColor={theme.textSecondary}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Feather
                name={showPassword ? 'eye-off' : 'eye'}
                size={20}
                color={theme.textSecondary}
              />
            </Pressable>
          </View>

          <Pressable
            style={styles.checkboxContainer}
            onPress={() => setAcceptedTerms(!acceptedTerms)}
          >
            <View
              style={[
                styles.checkbox,
                {
                  backgroundColor: acceptedTerms ? theme.primary : 'transparent',
                  borderColor: theme.border,
                },
              ]}
            >
              {acceptedTerms ? <Feather name="check" size={16} color="#FFFFFF" /> : null}
            </View>
            <ThemedText type="small" style={styles.termsText}>
              I agree to the Terms, including the Fraudulent Document Warning
            </ThemedText>
          </Pressable>

          <Button
            onPress={handleComplete}
            disabled={!name || !acceptedTerms || isLoading}
            style={styles.button}
          >
            Complete Setup
          </Button>
        </View>
      </View>
    </ScreenKeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
  },
  subtitle: {
    marginBottom: Spacing.xl,
  },
  photoPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['3xl'],
  },
  photoText: {
    marginTop: Spacing.xs,
    fontSize: 12,
  },
  form: {
    gap: Spacing.lg,
  },
  label: {
    marginBottom: Spacing.xs,
    fontWeight: '500',
  },
  input: {
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
    fontSize: 16,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
  },
  passwordInput: {
    flex: 1,
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: Spacing.md,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    marginRight: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  termsText: {
    flex: 1,
    lineHeight: 20,
  },
  button: {
    marginTop: Spacing.xl,
  },
});
