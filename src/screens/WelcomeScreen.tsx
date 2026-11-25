import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BigButton } from '../components/BigButton';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface WelcomeScreenProps {
  onCreateAccount: () => void;
  onHaveAccount: () => void;
}

export function WelcomeScreen({
  onCreateAccount,
  onHaveAccount,
}: WelcomeScreenProps) {
  const { colors, typography } = useApp();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandSection}>
          <View style={styles.logoFrame}>
            <Image
              source={require('../../assets/logo-farol.png')}
              style={styles.logo}
              resizeMode="cover"
            />
          </View>

          <Text
            style={[
              styles.appName,
              { color: colors.textPrimary, fontSize: typography.title + 2 },
            ]}
          >
            Farol Digital
          </Text>

          <Text
            style={[
              styles.headline,
              {
                color: colors.textPrimary,
                fontSize: typography.subtitle + 4,
                lineHeight: Math.round((typography.subtitle + 4) * 1.24),
              },
            ]}
          >
            Aprenda no seu ritmo, com segurança.
          </Text>

          <Text
            style={[
              styles.subcopy,
              {
                color: colors.textSecondary,
                fontSize: typography.body,
                lineHeight: Math.round(typography.body * 1.35),
              },
            ]}
          >
            Orientação simples. O app não movimenta seu dinheiro nem entra nas suas contas.
          </Text>
        </View>

        <View style={styles.actions}>
          <BigButton
            title="Criar minha conta"
            variant="primary"
            onPress={onCreateAccount}
          />
          <BigButton
            title="Já tenho conta"
            variant="secondary"
            onPress={onHaveAccount}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.xl,
    paddingBottom: SPACING.lg,
    gap: SPACING.lg,
  },
  brandSection: {
    alignItems: 'center',
    gap: 18,
  },
  logoFrame: {
    width: 164,
    height: 184,
    borderRadius: RADIUS.input,
    overflow: 'hidden',
  },
  logo: {
    width: '100%',
    height: '100%',
  },
  appName: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
  },
  headline: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
  },
  subcopy: {
    fontFamily: FONT_FAMILY.regular,
    textAlign: 'center',
  },
  actions: {
    gap: 12,
    width: '100%',
  },
});
