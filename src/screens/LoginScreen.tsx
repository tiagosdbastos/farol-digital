import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AlertCircle, Compass, Lock } from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { PinKeypad } from '../components/PinKeypad';
import { TextField } from '../components/TextField';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface LoginScreenProps {
  onBackToWelcome: () => void;
}

export function LoginScreen({ onBackToWelcome }: LoginScreenProps) {
  const { colors, typography, user, loginWithPin, resetPinLocally } = useApp();

  const [identifier, setIdentifier] = useState(user?.name ?? '');
  const [pin, setPin] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forgotMode, setForgotMode] = useState(false);

  const handleLogin = async () => {
    if (pin.length < 4) {
      setErrorMsg('Digite os 4 números da sua senha.');
      return;
    }
    const res = await loginWithPin(identifier, pin);
    if (!res.ok) {
      setErrorMsg(res.error ?? 'Não foi possível entrar.');
      setPin('');
    } else {
      setErrorMsg(null);
    }
  };

  const handleResetPin = async () => {
    if (pin.length < 4) {
      setErrorMsg('Escolha 4 números para a nova senha.');
      return;
    }
    await resetPinLocally(pin);
    setForgotMode(false);
    setPin('');
    setErrorMsg(null);
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.brandRow}>
            <View
              style={[
                styles.badge,
                {
                  backgroundColor: colors.help,
                  borderColor: colors.borderWarning,
                },
              ]}
            >
              <Compass size={26} color={colors.textOnWarning} />
            </View>
            <Text
              style={[
                styles.brandName,
                { color: colors.textPrimary, fontSize: typography.cardTitle },
              ]}
            >
              Farol Digital
            </Text>
          </View>

          <Text
            style={[
              styles.title,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            {forgotMode ? 'Criar nova senha' : 'Que bom ter você aqui'}
          </Text>

          {errorMsg ? (
            <View
              style={[
                styles.warningBanner,
                {
                  backgroundColor: colors.surfaceWarning,
                  borderColor: colors.borderWarning,
                },
              ]}
            >
              <AlertCircle size={24} color={colors.textOnSurfaceWarning} />
              <Text
                style={[
                  styles.bannerText,
                  { color: colors.textOnSurfaceWarning, fontSize: typography.small },
                ]}
              >
                {errorMsg}
              </Text>
            </View>
          ) : null}

          {!forgotMode ? (
            <>
              <TextField
                label="Nome ou telefone"
                value={identifier}
                onChangeText={setIdentifier}
                placeholder="Ex: Maria"
              />

              <Text
                style={[
                  styles.pinLabel,
                  { color: colors.textPrimary, fontSize: typography.body },
                ]}
              >
                Senha de 4 números
              </Text>

              <PinKeypad
                pin={pin}
                onChangePin={setPin}
                onConfirm={handleLogin}
                confirmLabel="Entrar"
              />

              <View style={styles.securityNote}>
                <Lock size={20} color={colors.textSecondary} />
                <Text
                  style={[
                    styles.noteText,
                    { color: colors.textSecondary, fontSize: typography.small },
                  ]}
                >
                  Sem captcha. Nunca pedimos senha do banco.
                </Text>
              </View>

              <View style={styles.actions}>
                {user ? (
                  <BigButton
                    title="Esqueci minha senha"
                    variant="secondary"
                    onPress={() => {
                      setForgotMode(true);
                      setPin('');
                      setErrorMsg(null);
                    }}
                  />
                ) : null}
                <BigButton
                  title="Voltar"
                  variant="secondary"
                  onPress={onBackToWelcome}
                />
              </View>
            </>
          ) : (
            <>
              <Text
                style={[
                  styles.noteText,
                  { color: colors.textSecondary, fontSize: typography.body },
                ]}
              >
                Digite abaixo uma nova senha de 4 números que seja fácil de lembrar.
              </Text>

              <PinKeypad
                pin={pin}
                onChangePin={setPin}
                onConfirm={handleResetPin}
                confirmLabel="Salvar"
              />

              <BigButton
                title="Cancelar"
                variant="secondary"
                onPress={() => {
                  setForgotMode(false);
                  setPin('');
                  setErrorMsg(null);
                }}
              />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  scrollContent: {
    padding: SPACING.lg,
    gap: 16,
    paddingBottom: 40,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  badge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    fontFamily: FONT_FAMILY.bold,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
  },
  pinLabel: {
    fontFamily: FONT_FAMILY.bold,
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.input,
    borderWidth: 2,
  },
  bannerText: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  securityNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 2,
  },
  noteText: {
    fontFamily: FONT_FAMILY.regular,
    flex: 1,
  },
  actions: {
    gap: 12,
    marginTop: 4,
  },
});
