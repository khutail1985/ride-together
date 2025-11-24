import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TextInput, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { Button } from '@/components/Button';
import { ScreenKeyboardAwareScrollView } from '@/components/ScreenKeyboardAwareScrollView';
import { useTheme } from '@/hooks/useTheme';
import { useAuth } from '@/contexts/AuthContext';
import { Spacing, BorderRadius } from '@/constants/theme';

type Props = NativeStackScreenProps<any, 'PhoneAuth'>;

export default function PhoneAuthScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const { signIn } = useAuth();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (resendTimer > 0) {
      const timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [resendTimer]);

  const handleSendOTP = () => {
    if (phone.length === 10) {
      setOtpSent(true);
      setResendTimer(30);
    }
  };

  const handleVerifyOTP = async () => {
    if (otp.length === 6) {
      setIsLoading(true);
      try {
        await signIn(phone, otp);
        navigation.replace('ProfileSetup');
      } catch (error) {
        console.error('Failed to verify OTP:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleResendOTP = () => {
    if (resendTimer === 0) {
      setResendTimer(30);
    }
  };

  return (
    <ScreenKeyboardAwareScrollView>
      <View style={styles.container}>
        <ThemedText type="h2" style={styles.title}>
          {otpSent ? 'Enter OTP' : 'Enter Phone Number'}
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          {otpSent
            ? `We've sent a 6-digit code to +91 ${phone}`
            : 'We will send you a verification code'}
        </ThemedText>

        {!otpSent ? (
          <View>
            <View style={[styles.phoneContainer, { backgroundColor: theme.backgroundDefault }]}>
              <ThemedText type="body" style={styles.countryCode}>
                +91
              </ThemedText>
              <TextInput
                style={[styles.input, { color: theme.text }]}
                placeholder="Enter 10-digit mobile number"
                placeholderTextColor={theme.textSecondary}
                keyboardType="phone-pad"
                maxLength={10}
                value={phone}
                onChangeText={setPhone}
              />
            </View>
            <Button onPress={handleSendOTP} disabled={phone.length !== 10} style={styles.button}>
              Send OTP
            </Button>
          </View>
        ) : (
          <View>
            <TextInput
              style={[styles.otpInput, { backgroundColor: theme.backgroundDefault, color: theme.text }]}
              placeholder="Enter 6-digit OTP"
              placeholderTextColor={theme.textSecondary}
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={setOtp}
              autoFocus
            />
            <View style={styles.resendContainer}>
              <ThemedText type="small" style={{ color: theme.textSecondary }}>
                Didn't receive code?
              </ThemedText>
              <Pressable onPress={handleResendOTP} disabled={resendTimer > 0}>
                <ThemedText
                  type="small"
                  style={[
                    styles.resendText,
                    { color: resendTimer > 0 ? theme.textSecondary : theme.primary },
                  ]}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                </ThemedText>
              </Pressable>
            </View>
            <Button onPress={handleVerifyOTP} disabled={otp.length !== 6 || isLoading} style={styles.button}>
              Verify OTP
            </Button>
          </View>
        )}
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
    marginBottom: Spacing['3xl'],
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
    marginBottom: Spacing.lg,
  },
  countryCode: {
    marginRight: Spacing.md,
    fontWeight: '600',
  },
  input: {
    flex: 1,
    fontSize: 16,
  },
  otpInput: {
    borderRadius: BorderRadius.xs,
    paddingHorizontal: Spacing.lg,
    height: Spacing.inputHeight,
    fontSize: 16,
    marginBottom: Spacing.md,
    textAlign: 'center',
    letterSpacing: 8,
    fontWeight: '600',
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.xl,
  },
  resendText: {
    fontWeight: '600',
  },
  button: {
    marginTop: Spacing.lg,
  },
});
