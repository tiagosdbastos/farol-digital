import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Landmark,
  MessageCircleWarning,
  PhoneOff,
  ShieldAlert,
  Volume2,
} from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { useApp } from '../context/AppContext';
import { SCAM_CARDS } from '../data/mockContent';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface ScamPreventionScreenProps {
  onBack: () => void;
}

export function ScamPreventionScreen({ onBack }: ScamPreventionScreenProps) {
  const { colors, typography, accessibility, speakText } = useApp();

  const renderIcon = (icon: 'pix' | 'whatsapp' | 'inss') => {
    const color = colors.danger;
    switch (icon) {
      case 'pix':
        return <Landmark size={28} color={color} />;
      case 'whatsapp':
        return <MessageCircleWarning size={28} color={color} />;
      case 'inss':
        return <PhoneOff size={28} color={color} />;
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.titleRow}>
        <ShieldAlert size={34} color={colors.danger} />
        <Text
          style={[
            styles.title,
            { color: colors.textPrimary, fontSize: typography.title },
          ]}
        >
          Reconheça os golpes
        </Text>
      </View>

      <Text
        style={[
          styles.subtitle,
          { color: colors.textSecondary, fontSize: typography.body },
        ]}
      >
        Se houver pressa, pedido de senha ou dinheiro, pare e confira.
      </Text>

      <BigButton
        title="Ouvir dicas em voz alta"
        variant="help"
        icon={<Volume2 size={24} color={colors.textOnWarning} />}
        onPress={() =>
          speakText(
            'Reconheça os golpes. Se houver pressa, pedido de senha ou dinheiro, pare e confira. Lembre sempre dos três passos: 1, Pare. 2, Confirme com um familiar. 3, Bloqueie o contato.'
          )
        }
      />

      {SCAM_CARDS.map((card) => (
        <View
          key={card.id}
          style={[
            styles.card,
            {
              backgroundColor: colors.surface,
              borderColor: accessibility.highContrast
                ? colors.help
                : colors.border,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            {renderIcon(card.icon)}
            <Text
              style={[
                styles.cardTitle,
                { color: colors.textPrimary, fontSize: typography.cardTitle },
              ]}
            >
              {card.title}
            </Text>
          </View>

          <View
            style={[
              styles.quoteBox,
              {
                backgroundColor: colors.surfaceDanger,
                borderColor: colors.danger,
              },
            ]}
          >
            <Text
              style={[
                styles.quoteText,
                {
                  color: accessibility.highContrast
                    ? colors.textPrimary
                    : colors.danger,
                  fontSize: typography.small,
                },
              ]}
            >
              {card.exampleQuote}
            </Text>
          </View>

          <Text
            style={[
              styles.protectLabel,
              { color: colors.textSecondary, fontSize: typography.small },
            ]}
          >
            Como me proteger:
          </Text>
          <Text
            style={[
              styles.protectSteps,
              { color: colors.textPrimary, fontSize: typography.body },
            ]}
          >
            {card.steps}
          </Text>
        </View>
      ))}

      <BigButton title="Voltar" variant="secondary" onPress={onBack} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    gap: 16,
    paddingBottom: 96,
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
    lineHeight: 26,
  },
  card: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    padding: 18,
    gap: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cardTitle: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  quoteBox: {
    borderRadius: RADIUS.input,
    borderWidth: 1,
    padding: 12,
  },
  quoteText: {
    fontFamily: FONT_FAMILY.bold,
    lineHeight: 22,
  },
  protectLabel: {
    fontFamily: FONT_FAMILY.regular,
  },
  protectSteps: {
    fontFamily: FONT_FAMILY.bold,
  },
});
