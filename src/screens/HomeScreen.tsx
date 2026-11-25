import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  HeartPulse,
  PlayCircle,
  ShieldAlert,
  Smartphone,
  Smile,
  Volume2,
} from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { useApp } from '../context/AppContext';
import { WHATSAPP_TUTORIAL_STEPS } from '../data/mockContent';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface HomeScreenProps {
  onOpenTrail: () => void;
  onOpenTutorial: () => void;
  onOpenScams: () => void;
}

export function HomeScreen({
  onOpenTrail,
  onOpenTutorial,
  onOpenScams,
}: HomeScreenProps) {
  const { user, colors, typography, accessibility, progress, speakText } = useApp();
  const [visualNotice, setVisualNotice] = useState(false);

  const firstName = user?.name?.split(' ')[0] || 'Maria';
  const currentStepNumber = Math.min(
    progress.currentStepIndex + 1,
    WHATSAPP_TUTORIAL_STEPS.length
  );

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho de boas-vindas */}
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.greeting,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            Olá, {firstName}!
          </Text>
          <Text
            style={[
              styles.subGreeting,
              { color: colors.textSecondary, fontSize: typography.body },
            ]}
          >
            Vamos aprender com calma.
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            speakText(
              `Olá, ${firstName}! Vamos aprender com calma. Toque em Trilhas de Aplicativos para começar o tutorial do WhatsApp.`
            )
          }
          accessibilityRole="button"
          accessibilityLabel="Ouvir boas-vindas"
          style={[
            styles.voiceBadge,
            {
              backgroundColor: colors.surfaceWarning,
              borderColor: colors.borderWarning,
            },
          ]}
        >
          {accessibility.voiceEnabled ? (
            <Volume2 size={24} color={colors.textOnSurfaceWarning} />
          ) : (
            <Smile size={24} color={colors.textOnSurfaceWarning} />
          )}
        </TouchableOpacity>
      </View>

      {/* Card 1: Trilhas de Aplicativos (FUNCIONAL) */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surfaceHighlight,
            borderColor: accessibility.highContrast
              ? colors.help
              : colors.borderHighlight,
            borderWidth: accessibility.highContrast ? 2 : 1,
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconCircle,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Smartphone size={28} color={colors.primary} />
          </View>
          <View style={styles.cardTitleWrap}>
            <Text
              style={[
                styles.cardTitle,
                { color: colors.textPrimary, fontSize: typography.cardTitle },
              ]}
            >
              Trilhas de Aplicativos
            </Text>
            <Text
              style={[
                styles.cardSubtitle,
                { color: colors.textSecondary, fontSize: typography.small },
              ]}
            >
              WhatsApp • Pix • Meu INSS
            </Text>
          </View>
        </View>
        <BigButton title="Continuar" variant="primary" onPress={onOpenTrail} />
      </View>

      {/* Card 2: Autocuidados (APENAS VISUAL NO MVP) */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: accessibility.highContrast ? colors.border : colors.border,
            borderWidth: 2,
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: colors.surfaceSuccess,
                borderColor: colors.borderSuccess,
              },
            ]}
          >
            <HeartPulse size={28} color={colors.success} />
          </View>
          <View style={styles.cardTitleWrap}>
            <Text
              style={[
                styles.cardTitle,
                { color: colors.textPrimary, fontSize: typography.cardTitle },
              ]}
            >
              Autocuidados
            </Text>
            <Text
              style={[
                styles.cardSubtitle,
                { color: colors.textSecondary, fontSize: typography.small },
              ]}
            >
              Remédio e consulta online
            </Text>
          </View>
        </View>
        <BigButton
          title={visualNotice ? 'Em breve nesta versão' : 'Ver mais tarde'}
          variant="secondary"
          onPress={() => setVisualNotice(!visualNotice)}
        />
      </View>

      {/* Card 3: Prevenção contra Golpes (abre TELA-10) */}
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surfaceDanger,
            borderColor: accessibility.highContrast
              ? colors.help
              : colors.danger,
            borderWidth: 2,
          },
        ]}
      >
        <View style={styles.cardHeader}>
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: colors.surface,
                borderColor: colors.danger,
              },
            ]}
          >
            <ShieldAlert size={28} color={colors.danger} />
          </View>
          <View style={styles.cardTitleWrap}>
            <Text
              style={[
                styles.cardTitle,
                { color: colors.textPrimary, fontSize: typography.cardTitle },
              ]}
            >
              Prevenção contra Golpes
            </Text>
            <Text
              style={[
                styles.cardSubtitle,
                { color: colors.textSecondary, fontSize: typography.small },
              ]}
            >
              Reconheça sinais de perigo
            </Text>
          </View>
        </View>
        <BigButton
          title="Ver dicas contra golpes"
          variant="danger"
          onPress={onOpenScams}
        />
      </View>

      {/* Card inferior: Continue de onde parou */}
      <TouchableOpacity
        activeOpacity={0.82}
        onPress={onOpenTutorial}
        accessibilityRole="button"
        accessibilityLabel="Continue de onde parou"
        style={[
          styles.resumeCard,
          {
            backgroundColor: colors.surface,
            borderColor: accessibility.highContrast ? colors.help : colors.border,
            borderWidth: 2,
          },
        ]}
      >
        <PlayCircle size={32} color={colors.primary} />
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.resumeTitle,
              { color: colors.textPrimary, fontSize: typography.body },
            ]}
          >
            Continue de onde parou
          </Text>
          <Text
            style={[
              styles.resumeSub,
              { color: colors.textSecondary, fontSize: typography.small },
            ]}
          >
            {progress.completed
              ? 'WhatsApp Básico • Concluído (rever)'
              : `WhatsApp Básico • etapa ${currentStepNumber} de ${WHATSAPP_TUTORIAL_STEPS.length}`}
          </Text>
        </View>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    gap: 16,
    paddingBottom: 96,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  greeting: {
    fontFamily: FONT_FAMILY.bold,
  },
  subGreeting: {
    fontFamily: FONT_FAMILY.regular,
    marginTop: 2,
  },
  voiceBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    borderRadius: RADIUS.card,
    padding: 18,
    gap: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitleWrap: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  cardTitle: {
    fontFamily: FONT_FAMILY.bold,
    flexShrink: 1,
  },
  cardSubtitle: {
    fontFamily: FONT_FAMILY.regular,
    flexShrink: 1,
  },
  resumeCard: {
    borderRadius: RADIUS.card,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  resumeTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  resumeSub: {
    fontFamily: FONT_FAMILY.regular,
    marginTop: 2,
  },
});
