import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Check, Lock, Map, Play } from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { ProgressBar } from '../components/ProgressBar';
import { useApp } from '../context/AppContext';
import { TRAIL_NODES, WHATSAPP_TUTORIAL_STEPS } from '../data/mockContent';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface TrailScreenProps {
  onStartWhatsAppTutorial: () => void;
}

export function TrailScreen({ onStartWhatsAppTutorial }: TrailScreenProps) {
  const { colors, typography, accessibility, progress } = useApp();

  const totalSteps = WHATSAPP_TUTORIAL_STEPS.length;
  const viewedCount = progress.completed
    ? totalSteps
    : Math.min(progress.currentStepIndex + 1, totalSteps);
  const ratio = progress.completed ? 1 : viewedCount / totalSteps;

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Cabeçalho da trilha */}
      <View style={styles.header}>
        <Text
          style={[
            styles.kicker,
            { color: colors.primary, fontSize: typography.small },
          ]}
        >
          Trilha de aplicativos
        </Text>
        <View style={styles.titleRow}>
          <Map size={32} color={colors.textPrimary} />
          <Text
            style={[
              styles.title,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            Aprender passo a passo
          </Text>
        </View>

        <ProgressBar
          progress={ratio}
          label={
            progress.completed
              ? 'Tutorial de WhatsApp concluído!'
              : `${viewedCount} de ${totalSteps} passos vistos`
          }
        />
      </View>

      {/* Nós da trilha */}
      <View style={styles.nodesList}>
        {TRAIL_NODES.map((node) => {
          const isCompleted = node.isFunctional && progress.completed;
          const isCurrent = node.isFunctional && !progress.completed;

          const cardBg = isCompleted
            ? colors.surfaceSuccess
            : isCurrent
            ? colors.surfaceHighlight
            : colors.surface;

          const cardBorder = isCompleted
            ? colors.success
            : isCurrent
            ? accessibility.highContrast
              ? colors.help
              : colors.primary
            : colors.border;

          const statusText = isCompleted
            ? 'Concluído — toque para rever'
            : isCurrent
            ? 'Você está aqui — toque para abrir'
            : 'Bloqueado por enquanto';

          return (
            <TouchableOpacity
              key={node.id}
              activeOpacity={node.isFunctional ? 0.8 : 1}
              disabled={!node.isFunctional}
              onPress={node.isFunctional ? onStartWhatsAppTutorial : undefined}
              accessibilityRole="button"
              accessibilityState={{ disabled: !node.isFunctional }}
              style={[
                styles.nodeCard,
                {
                  backgroundColor: cardBg,
                  borderColor: cardBorder,
                  opacity: node.isFunctional ? 1 : 0.72,
                },
              ]}
            >
              <View
                style={[
                  styles.nodeCircle,
                  {
                    backgroundColor: isCompleted
                      ? colors.success
                      : isCurrent
                      ? colors.primary
                      : colors.disabledBg,
                  },
                ]}
              >
                {isCompleted ? (
                  <Check size={28} color="#FFFFFF" strokeWidth={3} />
                ) : isCurrent ? (
                  <Play
                    size={26}
                    color={colors.textOnPrimary}
                    fill={colors.textOnPrimary}
                  />
                ) : (
                  <Lock size={24} color={colors.disabledText} />
                )}
              </View>

              <View style={styles.nodeInfo}>
                <Text
                  style={[
                    styles.nodeTitle,
                    { color: colors.textPrimary, fontSize: typography.cardTitle },
                  ]}
                >
                  {node.title}
                </Text>
                <Text
                  style={[
                    styles.nodeStatus,
                    {
                      color: isCompleted
                        ? colors.success
                        : isCurrent
                        ? colors.primary
                        : colors.textSecondary,
                      fontSize: typography.small,
                    },
                  ]}
                >
                  {statusText}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <BigButton
        title={
          progress.completed
            ? 'Rever tutorial do WhatsApp'
            : 'Abrir tutorial do WhatsApp'
        }
        variant="primary"
        onPress={onStartWhatsAppTutorial}
      />

      {/* Card de próximos passos */}
      <View
        style={[
          styles.footerNote,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <Text
          style={[
            styles.footerTitle,
            { color: colors.textPrimary, fontSize: typography.body },
          ]}
        >
          Próximos passos
        </Text>
        <Text
          style={[
            styles.footerSub,
            { color: colors.textSecondary, fontSize: typography.small },
          ]}
        >
          Praticar com segurança e rever quando quiser.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    gap: 18,
    paddingBottom: 96,
  },
  header: {
    gap: 10,
  },
  kicker: {
    fontFamily: FONT_FAMILY.bold,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  nodesList: {
    gap: 14,
  },
  nodeCard: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  nodeCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nodeInfo: {
    flex: 1,
    minWidth: 0,
    gap: 4,
  },
  nodeTitle: {
    fontFamily: FONT_FAMILY.bold,
    flexShrink: 1,
  },
  nodeStatus: {
    fontFamily: FONT_FAMILY.bold,
    flexShrink: 1,
  },
  footerNote: {
    borderRadius: RADIUS.card,
    borderWidth: 1,
    padding: 16,
    gap: 4,
  },
  footerTitle: {
    fontFamily: FONT_FAMILY.bold,
  },
  footerSub: {
    fontFamily: FONT_FAMILY.regular,
  },
});
