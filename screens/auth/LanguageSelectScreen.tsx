import React, { useState } from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Button } from '@/components/Button';
import { ScreenScrollView } from '@/components/ScreenScrollView';
import { useTheme } from '@/hooks/useTheme';
import { Spacing, BorderRadius } from '@/constants/theme';

type Props = NativeStackScreenProps<any, 'LanguageSelect'>;

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिन्दी' },
  { code: 'ta', name: 'தமிழ்' },
  { code: 'te', name: 'తెలుగు' },
  { code: 'mr', name: 'मराठी' },
  { code: 'bn', name: 'বাংলা' },
];

export default function LanguageSelectScreen({ navigation }: Props) {
  const { theme } = useTheme();
  const [selected, setSelected] = useState('en');

  const handleContinue = () => {
    navigation.navigate('Welcome');
  };

  return (
    <ScreenScrollView>
      <View style={styles.container}>
        <ThemedText type="h2" style={styles.title}>
          Choose Your Language
        </ThemedText>
        <ThemedText type="body" style={[styles.subtitle, { color: theme.textSecondary }]}>
          Select your preferred language to continue
        </ThemedText>

        <View style={styles.grid}>
          {LANGUAGES.map((lang) => (
            <Pressable
              key={lang.code}
              onPress={() => setSelected(lang.code)}
              style={[
                styles.languageCard,
                {
                  backgroundColor: selected === lang.code ? theme.primary : theme.cardBackground,
                  borderColor: theme.border,
                },
              ]}
            >
              <ThemedText
                type="body"
                style={{
                  color: selected === lang.code ? '#FFFFFF' : theme.text,
                  fontWeight: '600',
                }}
              >
                {lang.name}
              </ThemedText>
            </Pressable>
          ))}
        </View>

        <Button onPress={handleContinue} style={styles.button}>
          Continue
        </Button>
      </View>
    </ScreenScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.xl,
  },
  title: {
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  subtitle: {
    marginBottom: Spacing['3xl'],
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing['4xl'],
  },
  languageCard: {
    width: '47%',
    padding: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60,
  },
  button: {
    marginTop: Spacing.xl,
  },
});
