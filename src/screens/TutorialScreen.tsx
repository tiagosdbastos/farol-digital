import React, { useEffect, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  PartyPopper,
  ShieldCheck,
  Volume2,
} from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { ProgressBar } from '../components/ProgressBar';
import { WhatsAppSimulator } from '../components/WhatsAppSimulator';
import { useApp } from '../context/AppContext';
import {
  WHATSAPP_SCAM_ALERT,
  WHATSAPP_TUTORIAL_STEPS,
} from '../data/mockContent';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface TutorialScreenProps {
  onExitToTrail: () => void;
  onExitToHome: () => void;
}

type Phase = 'step' | 'alert' | 'assessment';

export function TutorialScreen({
  onExitToTrail,
  onExitToHome,
}: TutorialScreenProps) {
  const {
    colors,
    typography,
    accessibility,
    progress,
    saveTutorialStep,
    confirmScamAlert,
    completeTutorialWithAssessment,
    speakText,
    stopSpeech,
  } = useApp();

  const [stepIndex, setStepIndex] = useState(
    Math.min(progress.currentStepIndex, WHATSAPP_TUTORIAL_STEPS.length - 1)
  );
  const [phase, setPhase] = useState<Phase>('step');
  const [tappedTarget, setTappedTarget] = useState(false);

  const [neededHelp, setNeededHelp] = useState<boolean | null>(null);
  const [confidenceScore, setConfidenceScore] = useState<number | null>(null);

  const currentStep = WHATSAPP_TUTORIAL_STEPS[stepIndex];
  const totalSteps = WHATSAPP_TUTORIAL_STEPS.length;

  useEffect(() => {
    setTappedTarget(false);
    if (accessibility.voiceEnabled && phase === 'step') {
      speakText(currentStep.speechText);
    }
    return () => {
      stopSpeech();
    };
  }, [stepIndex, phase, accessibility.voiceEnabled, currentStep.speechText, speakText, stopSpeech]);

  const handleBackStep = async () => {
    if (stepIndex > 0) {
      const prev = stepIndex - 1;
      setStepIndex(prev);
      await saveTutorialStep(prev);
    } else {
      await saveTutorialStep(0);
      onExitToTrail();
    }
  };

  const handleNextStep = async () => {
    if (stepIndex < totalSteps - 1) {
      const next = stepIndex + 1;
      setStepIndex(next);
      await saveTutorialStep(next);
    } else {
      await saveTutorialStep(stepIndex);
      setPhase('alert');
      if (accessibility.voiceEnabled) {
        speakText(
          `${WHATSAPP_SCAM_ALERT.title}. ${WHATSAPP_SCAM_ALERT.bullets.join(' ')}`
        );
      }
    }
  };

  const handleSaveAndExit = async () => {
    stopSpeech();
    await saveTutorialStep(stepIndex);
    onExitToTrail();
  };

  const handleFinishAssessment = async (skip: boolean) => {
    stopSpeech();
    await completeTutorialWithAssessment({
      neededHelp: skip ? null : neededHelp,
      confidenceScore: skip ? null : confidenceScore,
    });
    if (skip) {
      onExitToHome();
    } else {
      onExitToTrail();
    }
  };

  // FASE 2: ALERTA DE GOLPE OBRIGATÓRIO (RN-002 — Frames 06.2 e 06.3)
  if (phase === 'alert') {
    const confirmed = progress.alertConfirmed;
    return (
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.alertCenter}>
          <View
            style={[
              styles.alertIconCircle,
              {
                backgroundColor: confirmed
                  ? colors.surfaceSuccess
                  : colors.surfaceDanger,
                borderColor: confirmed ? colors.success : colors.danger,
              },
            ]}
          >
            {confirmed ? (
              <ShieldCheck size={44} color={colors.success} />
            ) : (
              <AlertTriangle size={44} color={colors.danger} />
            )}
          </View>

          <Text
            style={[
              styles.alertTitle,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            {WHATSAPP_SCAM_ALERT.title}
          </Text>

          <View
            style={[
              styles.alertCard,
              {
                backgroundColor: confirmed
                  ? colors.surfaceSuccess
                  : colors.surfaceDanger,
                borderColor: confirmed ? colors.success : colors.danger,
              },
            ]}
          >
            {WHATSAPP_SCAM_ALERT.bullets.map((bullet, idx) => (
              <View key={idx} style={styles.bulletRow}>
                <Text
                  style={[
                    styles.bulletDot,
                    {
                      color: confirmed ? colors.success : colors.danger,
                      fontSize: typography.body,
                    },
                  ]}
                >
                  •
                </Text>
                <Text
                  style={[
                    styles.bulletText,
                    { color: colors.textPrimary, fontSize: typography.body },
                  ]}
                >
                  {bullet}
                </Text>
              </View>
            ))}
          </View>

          <BigButton
            title="Ouvir alerta em voz alta"
            variant="help"
            icon={<Volume2 size={24} color={colors.textOnWarning} />}
            onPress={() =>
              speakText(
                `${WHATSAPP_SCAM_ALERT.title}. ${WHATSAPP_SCAM_ALERT.bullets.join(' ')}`
              )
            }
          />

          {!confirmed ? (
            <BigButton
              title={WHATSAPP_SCAM_ALERT.confirmButtonText}
              variant="danger"
              onPress={confirmScamAlert}
            />
          ) : (
            <View
              style={[
                styles.confirmedPill,
                {
                  backgroundColor: colors.surfaceSuccess,
                  borderColor: colors.success,
                },
              ]}
            >
              <CheckCircle2 size={24} color={colors.success} />
              <Text
                style={[
                  styles.confirmedText,
                  { color: colors.textPrimary, fontSize: typography.small },
                ]}
              >
                {WHATSAPP_SCAM_ALERT.confirmedMessage}
              </Text>
            </View>
          )}

          {/* Regra RN-002: Concluir tutorial só libera após confirmar o alerta */}
          <BigButton
            title="Concluir tutorial"
            variant="primary"
            disabled={!confirmed}
            onPress={() => setPhase('assessment')}
          />
        </View>
      </ScrollView>
    );
  }

  // FASE 3: CONCLUSÃO E AUTOAVALIAÇÃO (RF-010 — Frame 06.4)
  if (phase === 'assessment') {
    const scores = [1, 2, 3, 4, 5];
    return (
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.alertCenter}>
          <View
            style={[
              styles.alertIconCircle,
              {
                backgroundColor: colors.surfaceWarning,
                borderColor: colors.borderWarning,
              },
            ]}
          >
            <PartyPopper size={44} color={colors.textOnSurfaceWarning} />
          </View>

          <Text
            style={[
              styles.alertTitle,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            Parabéns, você conseguiu!
          </Text>

          <View style={styles.questionBlock}>
            <Text
              style={[
                styles.questionLabel,
                { color: colors.textPrimary, fontSize: typography.body },
              ]}
            >
              Precisou de ajuda de alguém?
            </Text>
            <View style={styles.yesNoRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setNeededHelp(true)}
                style={[
                  styles.choiceBtn,
                  {
                    backgroundColor:
                      neededHelp === true ? colors.primary : colors.surface,
                    borderColor:
                      neededHelp === true ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    {
                      color:
                        neededHelp === true
                          ? colors.textOnPrimary
                          : colors.textPrimary,
                      fontSize: typography.button,
                    },
                  ]}
                >
                  Sim
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => setNeededHelp(false)}
                style={[
                  styles.choiceBtn,
                  {
                    backgroundColor:
                      neededHelp === false ? colors.primary : colors.surface,
                    borderColor:
                      neededHelp === false ? colors.primary : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.choiceText,
                    {
                      color:
                        neededHelp === false
                          ? colors.textOnPrimary
                          : colors.textPrimary,
                      fontSize: typography.button,
                    },
                  ]}
                >
                  Não
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.questionBlock}>
            <Text
              style={[
                styles.questionLabel,
                { color: colors.textPrimary, fontSize: typography.body },
              ]}
            >
              Como está sua confiança? (1 a 5)
            </Text>
            <View style={styles.scoreRow}>
              {scores.map((num) => {
                const selected = confidenceScore === num;
                return (
                  <TouchableOpacity
                    key={num}
                    activeOpacity={0.8}
                    onPress={() => setConfidenceScore(num)}
                    style={[
                      styles.scoreBtn,
                      {
                        backgroundColor: selected
                          ? colors.help
                          : colors.surface,
                        borderColor: selected
                          ? colors.borderWarning
                          : colors.border,
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.choiceText,
                        {
                          color: selected
                            ? colors.textOnWarning
                            : colors.textPrimary,
                          fontSize: typography.cardTitle,
                        },
                      ]}
                    >
                      {num}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>

          <BigButton
            title="Continuar aprendendo"
            variant="primary"
            onPress={() => handleFinishAssessment(false)}
          />
          <BigButton
            title="Agora não"
            variant="secondary"
            onPress={() => handleFinishAssessment(true)}
          />
        </View>
      </ScrollView>
    );
  }

  // FASE 1: ETAPA DO TUTORIAL (Frame 06.1 / 11.3)
  return (
    <ScrollView
      contentContainerStyle={styles.tutorialScrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.tutorialTopSection}>
        {/* Barra superior compacta: Sair e Ouvir sem roubar espaço dos botões */}
        <View style={styles.topUtilityRow}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={handleSaveAndExit}
            accessibilityRole="button"
            accessibilityLabel="Sair e continuar depois"
            style={[
              styles.utilityPill,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
              },
            ]}
          >
            <ArrowLeft size={18} color={colors.textPrimary} />
            <Text
              style={[
                styles.utilityText,
                { color: colors.textPrimary, fontSize: typography.small - 1 },
              ]}
            >
              Sair
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => speakText(currentStep.speechText)}
            accessibilityRole="button"
            accessibilityLabel="Ouvir instrução em voz alta"
            style={[
              styles.utilityPill,
              {
                backgroundColor: colors.help,
                borderColor: colors.borderWarning,
              },
            ]}
          >
            <Volume2 size={18} color={colors.textOnWarning} />
            <Text
              style={[
                styles.utilityText,
                { color: colors.textOnWarning, fontSize: typography.small - 1 },
              ]}
            >
              Ouvir
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stepHeader}>
          <ProgressBar
            progress={(stepIndex + 1) / totalSteps}
            label={`Etapa ${stepIndex + 1} de ${totalSteps}`}
          />
          <Text
            style={[
              styles.stepTitle,
              { color: colors.textPrimary, fontSize: typography.subtitle + 2 },
            ]}
          >
            {currentStep.title}
          </Text>
        </View>

        {/* Simulação visual fiel ao WhatsApp — foco principal da tela */}
        <WhatsAppSimulator
          variant={currentStep.mockVariant}
          tapped={tappedTarget}
          onTapTarget={() => setTappedTarget(true)}
        />

        <View
          style={[
            styles.instructionCard,
            {
              backgroundColor: colors.surfaceHighlight,
              borderColor: accessibility.highContrast
                ? colors.help
                : colors.borderHighlight,
            },
          ]}
        >
          <Text
            style={[
              styles.instruction,
              {
                color: colors.textPrimary,
                fontSize: typography.cardTitle,
              },
            ]}
          >
            {currentStep.instruction}
          </Text>
        </View>
      </View>

      <View style={styles.navRow}>
        <BigButton
          title="Voltar"
          variant="secondary"
          onPress={handleBackStep}
          style={{ flex: 1 }}
        />
        <BigButton
          title={tappedTarget ? 'Avançar' : 'Pular'}
          variant={tappedTarget ? 'primary' : 'secondary'}
          onPress={handleNextStep}
          style={{ flex: 1 }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.lg,
    gap: 16,
  },
  tutorialScrollContent: {
    flexGrow: 1,
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.md,
    gap: 16,
  },
  tutorialTopSection: {
    gap: 14,
  },
  topUtilityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  utilityPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.pill,
    borderWidth: 2,
  },
  utilityText: {
    fontFamily: FONT_FAMILY.bold,
  },
  stepHeader: {
    gap: 10,
  },
  stepTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  instructionCard: {
    borderRadius: RADIUS.input,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  instruction: {
    fontFamily: FONT_FAMILY.bold,
  },
  navRow: {
    flexDirection: 'row',
    gap: 12,
  },
  alertCenter: {
    gap: 18,
    alignItems: 'center',
  },
  alertIconCircle: {
    width: 88,
    height: 88,
    borderRadius: 44,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  alertTitle: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
  },
  alertCard: {
    width: '100%',
    borderRadius: RADIUS.card,
    borderWidth: 2,
    padding: 18,
    gap: 12,
  },
  bulletRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  bulletDot: {
    fontFamily: FONT_FAMILY.bold,
  },
  bulletText: {
    fontFamily: FONT_FAMILY.regular,
    flex: 1,
    flexShrink: 1,
  },
  confirmedPill: {
    width: '100%',
    borderRadius: RADIUS.input,
    borderWidth: 2,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  confirmedText: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
    flexShrink: 1,
  },
  questionBlock: {
    width: '100%',
    gap: 10,
  },
  questionLabel: {
    fontFamily: FONT_FAMILY.bold,
  },
  yesNoRow: {
    flexDirection: 'row',
    gap: 12,
  },
  choiceBtn: {
    flex: 1,
    minHeight: 60,
    borderRadius: RADIUS.input,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  choiceText: {
    fontFamily: FONT_FAMILY.bold,
  },
  scoreRow: {
    flexDirection: 'row',
    gap: 8,
  },
  scoreBtn: {
    flex: 1,
    minHeight: 58,
    borderRadius: RADIUS.input,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
