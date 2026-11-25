import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  HeartHandshake,
  KeyRound,
  Lock,
  UserRound,
} from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { PinKeypad } from '../components/PinKeypad';
import { ProgressBar } from '../components/ProgressBar';
import { TextField } from '../components/TextField';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';
import { formatPhoneBr } from '../utils/phoneMask';

interface RegisterScreenProps {
  onBackToWelcome: () => void;
}

export function RegisterScreen({ onBackToWelcome }: RegisterScreenProps) {
  const { colors, typography, accessibility, registerUser } = useApp();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [name, setName] = useState('');
  const [ageText, setAgeText] = useState('');
  const [step1Error, setStep1Error] = useState<string | null>(null);

  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [step2Error, setStep2Error] = useState<string | null>(null);

  const [pin, setPin] = useState('');
  const [lgpdConsent, setLgpdConsent] = useState(false);
  const [step3Error, setStep3Error] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleStep1Next = () => {
    const trimmedName = name.trim();
    const parsedAge = parseInt(ageText.replace(/\D/g, ''), 10);

    if (!trimmedName) {
      setStep1Error('Por favor, escreva o nome pelo qual prefere ser chamada.');
      return;
    }

    if (Number.isNaN(parsedAge) || parsedAge < 60 || parsedAge > 120) {
      setStep1Error(
        `${trimmedName}, a idade precisa estar entre 60 e 120 anos. Seus dados continuam aqui.`
      );
      return;
    }

    setStep1Error(null);
    setStep(2);
  };

  const handleStep2Next = () => {
    const cleanPhone = contactPhone.replace(/\D/g, '');
    if (!contactName.trim()) {
      setStep2Error('Escreva o nome da pessoa de confiança.');
      return;
    }
    if (cleanPhone.length < 8) {
      setStep2Error('Digite um telefone válido com DDD para essa pessoa.');
      return;
    }
    setStep2Error(null);
    setStep(3);
  };

  const handleFinishRegistration = async () => {
    if (pin.length !== 4) {
      setStep3Error('Escolha 4 números para a sua senha.');
      return;
    }
    if (!lgpdConsent) {
      setStep3Error('Toque na caixinha azul para aceitar o uso dos seus dados.');
      return;
    }
    setStep3Error(null);
    setSaving(true);
    try {
      const parsedAge = parseInt(ageText.replace(/\D/g, ''), 10) || 68;
      // Mostra a tela 02.4 "Tudo pronto!" antes de liberar o acesso direto ao Início
      setStep(4);
      // Salva em seguida quando usuário tocar em "Ir para o início", ou já salva aqui mantendo tela 4?
      // Como registerUser seta isLoggedIn = true, vamos chamar registerUser ao clicar em "Ir para o início".
    } finally {
      setSaving(false);
    }
  };

  const handleEnterHome = async () => {
    setSaving(true);
    try {
      const parsedAge = parseInt(ageText.replace(/\D/g, ''), 10) || 68;
      await registerUser({
        name: name.trim(),
        age: parsedAge,
        pin,
        lgpdConsent: true,
        trustedContact: {
          name: contactName.trim(),
          phone: contactPhone.trim(),
        },
      });
    } finally {
      setSaving(false);
    }
  };

  if (step === 4) {
    return (
      <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
        <View style={styles.doneContainer}>
          <View style={styles.doneCenter}>
            <View
              style={[
                styles.doneBadge,
                {
                  backgroundColor: colors.surfaceSuccess,
                  borderColor: colors.borderSuccess,
                },
              ]}
            >
              <CheckCircle2 size={54} color={colors.success} strokeWidth={2.2} />
            </View>
            <Text
              style={[
                styles.title,
                {
                  color: colors.textPrimary,
                  fontSize: typography.title,
                  textAlign: 'center',
                },
              ]}
            >
              Tudo pronto, {name.trim()}!
            </Text>
            <Text
              style={[
                styles.subtitle,
                {
                  color: colors.textSecondary,
                  fontSize: typography.body,
                  textAlign: 'center',
                },
              ]}
            >
              Você pode aprender com calma. Seu progresso fica salvo neste aparelho.
            </Text>
          </View>

          <BigButton
            title={saving ? 'Entrando...' : 'Ir para o início'}
            variant="primary"
            disabled={saving}
            onPress={handleEnterHome}
          />
        </View>
      </SafeAreaView>
    );
  }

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
          {/* Cabeçalho com passo e progresso */}
          <View style={styles.header}>
            <Text
              style={[
                styles.stepTag,
                { color: colors.primary, fontSize: typography.label },
              ]}
            >
              Passo {step} de 3
            </Text>

            <View style={styles.titleRow}>
              {step === 1 && (
                <UserRound size={34} color={colors.textPrimary} strokeWidth={2.2} />
              )}
              {step === 2 && (
                <HeartHandshake
                  size={34}
                  color={colors.textPrimary}
                  strokeWidth={2.2}
                />
              )}
              {step === 3 && (
                <KeyRound size={34} color={colors.textPrimary} strokeWidth={2.2} />
              )}
              <Text
                style={[
                  styles.title,
                  { color: colors.textPrimary, fontSize: typography.title },
                ]}
              >
                {step === 1 && (step1Error ? 'Só falta conferir um detalhe' : 'Vamos nos conhecer')}
                {step === 2 && 'Uma pessoa de confiança'}
                {step === 3 && 'Crie uma senha de 4 números'}
              </Text>
            </View>

            <ProgressBar progress={step / 3} />
          </View>

          {/* PASSO 1 */}
          {step === 1 && (
            <View style={styles.stepBody}>
              {step1Error ? (
                <View
                  style={[
                    styles.warningBanner,
                    {
                      backgroundColor: colors.surfaceWarning,
                      borderColor: colors.borderWarning,
                    },
                  ]}
                >
                  <AlertCircle size={26} color={colors.textOnSurfaceWarning} />
                  <Text
                    style={[
                      styles.bannerText,
                      { color: colors.textOnSurfaceWarning, fontSize: typography.small },
                    ]}
                  >
                    {step1Error}
                  </Text>
                </View>
              ) : (
                <Text
                  style={[
                    styles.subtitle,
                    { color: colors.textSecondary, fontSize: typography.body },
                  ]}
                >
                  Use o nome pelo qual prefere ser chamada.
                </Text>
              )}

              <TextField
                label="Seu nome"
                value={name}
                onChangeText={setName}
                placeholder="Ex: Maria"
              />

              <TextField
                label="Idade aproximada"
                value={ageText}
                onChangeText={setAgeText}
                placeholder="Ex: 68"
                keyboardType="numeric"
                maxLength={3}
                hasError={Boolean(step1Error)}
                helperText={step1Error ? 'Pode conferir este número?' : undefined}
              />

              <View
                style={[
                  styles.infoBox,
                  {
                    backgroundColor: colors.surfaceHighlight,
                    borderColor: colors.borderHighlight,
                    borderWidth: accessibility.highContrast ? 2 : 1,
                  },
                ]}
              >
                <Lock size={26} color={colors.textPrimary} />
                <Text
                  style={[
                    styles.infoText,
                    { color: colors.textPrimary, fontSize: typography.small },
                  ]}
                >
                  Esses dados ajudam a deixar os textos mais confortáveis.
                </Text>
              </View>

              <View style={styles.actions}>
                <BigButton
                  title={step1Error ? 'Revisar idade e continuar' : 'Continuar'}
                  variant="primary"
                  onPress={handleStep1Next}
                />
                <BigButton
                  title="Voltar"
                  variant="secondary"
                  onPress={onBackToWelcome}
                />
              </View>
            </View>
          )}

          {/* PASSO 2 */}
          {step === 2 && (
            <View style={styles.stepBody}>
              <Text
                style={[
                  styles.subtitle,
                  { color: colors.textSecondary, fontSize: typography.body },
                ]}
              >
                Escolha UMA pessoa que você conhece bem.
              </Text>

              {step2Error ? (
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
                    {step2Error}
                  </Text>
                </View>
              ) : null}

              <TextField
                label="Nome"
                value={contactName}
                onChangeText={setContactName}
                placeholder="Ex: Ana"
              />

              <TextField
                label="Telefone"
                value={contactPhone}
                onChangeText={(text) => setContactPhone(formatPhoneBr(text))}
                placeholder="Ex: (11)98888-1212"
                keyboardType="phone-pad"
                maxLength={14}
              />

              <View
                style={[
                  styles.infoBox,
                  {
                    backgroundColor: colors.surfaceHighlight,
                    borderColor: colors.borderHighlight,
                    borderWidth: accessibility.highContrast ? 2 : 1,
                  },
                ]}
              >
                <HeartHandshake size={26} color={colors.textPrimary} />
                <Text
                  style={[
                    styles.infoText,
                    { color: colors.textPrimary, fontSize: typography.small },
                  ]}
                >
                  Ela só recebe um aviso quando você pedir ajuda.
                </Text>
              </View>

              <View style={styles.actions}>
                <BigButton
                  title="Continuar"
                  variant="primary"
                  onPress={handleStep2Next}
                />
                <BigButton
                  title="Voltar"
                  variant="secondary"
                  onPress={() => setStep(1)}
                />
              </View>
            </View>
          )}

          {/* PASSO 3 */}
          {step === 3 && (
            <View style={styles.stepBody}>
              {step3Error ? (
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
                    {step3Error}
                  </Text>
                </View>
              ) : null}

              <PinKeypad
                pin={pin}
                onChangePin={setPin}
                onConfirm={handleFinishRegistration}
                confirmLabel="Confirmar"
                confirmDisabled={saving}
              />

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setLgpdConsent(!lgpdConsent)}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: lgpdConsent }}
                style={[
                  styles.consentBox,
                  {
                    backgroundColor: colors.surfaceHighlight,
                    borderColor: colors.borderHighlight,
                    borderWidth: accessibility.highContrast ? 2 : 1,
                  },
                ]}
              >
                <View
                  style={[
                    styles.checkbox,
                    {
                      backgroundColor: lgpdConsent ? colors.primary : colors.surface,
                      borderColor: lgpdConsent ? colors.primary : colors.border,
                    },
                  ]}
                >
                  {lgpdConsent ? (
                    <Check size={20} color={colors.textOnPrimary} strokeWidth={3} />
                  ) : null}
                </View>
                <Text
                  style={[
                    styles.consentText,
                    { color: colors.textPrimary, fontSize: typography.small },
                  ]}
                >
                  Aceito que meus dados sejam usados só para personalizar meu aprendizado. Posso apagar quando quiser.
                </Text>
              </TouchableOpacity>

              <BigButton
                title="Voltar"
                variant="secondary"
                onPress={() => setStep(2)}
              />
            </View>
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
    gap: 20,
    paddingBottom: 40,
  },
  header: {
    gap: 10,
  },
  stepTag: {
    fontFamily: FONT_FAMILY.bold,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  subtitle: {
    fontFamily: FONT_FAMILY.regular,
  },
  stepBody: {
    gap: 16,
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
    flexShrink: 1,
  },
  infoBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.input,
  },
  infoText: {
    fontFamily: FONT_FAMILY.regular,
    flex: 1,
    flexShrink: 1,
  },
  consentBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 14,
    borderRadius: RADIUS.input,
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 8,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  consentText: {
    fontFamily: FONT_FAMILY.regular,
    flex: 1,
    flexShrink: 1,
  },
  actions: {
    gap: 12,
    marginTop: 4,
  },
  doneContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.lg,
  },
  doneCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
  },
  doneBadge: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
