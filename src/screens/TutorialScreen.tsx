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
  Camera,
  CheckCircle2,
  MousePointerClick,
  PartyPopper,
  Play,
  Send,
  ShieldCheck,
  Volume2,
} from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { ProgressBar } from '../components/ProgressBar';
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
            <PartyPopper size={44} color={colors.textOnWarning} />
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
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.stepHeader}>
        <ProgressBar
          progress={(stepIndex + 1) / totalSteps}
          label={`Etapa ${stepIndex + 1} de ${totalSteps}`}
        />
        <Text
          style={[
            styles.stepTitle,
            { color: colors.textPrimary, fontSize: typography.title },
          ]}
        >
          {currentStep.title}
        </Text>
      </View>

      {/* Simulação visual do WhatsApp */}
      <View
        style={[
          styles.mockPhone,
          {
            backgroundColor: colors.surface,
            borderColor: accessibility.highContrast ? colors.border : colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.mockTopBar,
            {
              backgroundColor: accessibility.highContrast ? '#111111' : '#E7F5EE',
              borderBottomColor: colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.mockAppTitle,
              { color: colors.textPrimary, fontSize: typography.small },
            ]}
          >
            {currentStep.mockVariant === 'whatsapp-safety'
              ? 'WhatsApp • +55 11 98888-1212'
              : 'WhatsApp (Simulação)'}
          </Text>
        </View>

        <View style={styles.mockBody}>
          {currentStep.mockVariant === 'whatsapp-chat' ||
          currentStep.mockVariant === 'whatsapp-send' ? (
            <View
              style={[
                styles.chatBubble,
                {
                  backgroundColor: accessibility.highContrast
                    ? '#222222'
                    : '#FFF7DC',
                },
              ]}
            >
              <Text
                style={[
                  styles.chatBubbleText,
                  { color: colors.textPrimary, fontSize: typography.small },
                ]}
              >
                Oi! Tudo bem por aí?
              </Text>
            </View>
          ) : null}

          {/* Área destacada interativa ("Toque aqui") */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setTappedTarget(true)}
            accessibilityRole="button"
            accessibilityLabel={currentStep.targetLabel}
            style={[
              styles.targetArea,
              {
                backgroundColor: tappedTarget
                  ? colors.surfaceSuccess
                  : colors.surfaceWarning,
                borderColor: tappedTarget ? colors.success : colors.borderWarning,
              },
            ]}
          >
            {currentStep.mockVariant === 'whatsapp-audio' ? (
              <Play size={28} color={colors.textOnWarning} />
            ) : currentStep.mockVariant === 'whatsapp-send' ? (
              <Send size={28} color={colors.textOnWarning} />
            ) : currentStep.mockVariant === 'whatsapp-photo' ? (
              <Camera size={28} color={colors.textOnWarning} />
            ) : (
              <MousePointerClick size={28} color={colors.textOnWarning} />
            )}

            <Text
              style={[
                styles.targetText,
                {
                  color: tappedTarget ? colors.textPrimary : colors.textOnWarning,
                  fontSize: typography.body,
                },
              ]}
            >
              {tappedTarget
                ? 'Muito bem! Agora toque em Avançar.'
                : currentStep.targetLabel}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text
        style={[
          styles.instruction,
          { color: colors.textPrimary, fontSize: typography.body },
        ]}
      >
        {currentStep.instruction}
      </Text>

      <View style={styles.navRow}>
        <BigButton
          title="Voltar"
          variant="secondary"
          onPress={handleBackStep}
          style={{ flex: 1 }}
        />
        <BigButton
          title={stepIndex === totalSteps - 1 ? 'Última etapa' : 'Avançar'}
          variant="primary"
          onPress={handleNextStep}
          style={{ flex: 1 }}
        />
      </View>

      <BigButton
        title="Ouvir"
        variant="help"
        icon={<Volume2 size={24} color={colors.textOnWarning} />}
        onPress={() => speakText(currentStep.speechText)}
      />

      <BigButton
        title="Sair e continuar depois"
        variant="secondary"
        onPress={handleSaveAndExit}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    gap: 16,
    paddingBottom: 96,
  },
  stepHeader: {
    gap: 10,
  },
  stepTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  mockPhone: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    overflow: 'hidden',
  },
  mockTopBar: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  mockAppTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  mockBody: {
    padding: 14,
    gap: 12,
  },
  chatBubble: {
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  chatBubbleText: {
    fontFamily: FONT_FAMILY.regular,
  },
  targetArea: {
    minHeight: 84,
    borderRadius: RADIUS.input,
    borderWidth: 3,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  targetText: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  instruction: {
    fontFamily: FONT_FAMILY.regular,
    lineHeight: 28,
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
    lineHeight: 26,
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
