import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Info, PhoneCall, Send } from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { TextField } from '../components/TextField';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';

interface HelpContactScreenProps {
  onBackHome: () => void;
}

export function HelpContactScreen({ onBackHome }: HelpContactScreenProps) {
  const { user, colors, typography, accessibility, recordHelpRequest } = useApp();
  const [topic, setTopic] = useState('');
  const [sent, setSent] = useState(false);

  const contactName = user?.trustedContact?.name || 'Pessoa de confiança';
  const contactInitial = contactName.charAt(0).toUpperCase();

  const handleSend = async () => {
    await recordHelpRequest(topic);
    setSent(true);
  };

  if (sent) {
    return (
      <View style={styles.sentContainer}>
        <View style={styles.sentCenter}>
          <View
            style={[
              styles.sentCircle,
              {
                backgroundColor: colors.surfaceSuccess,
                borderColor: colors.borderSuccess,
              },
            ]}
          >
            <Send size={42} color={colors.success} />
          </View>
          <Text
            style={[
              styles.sentTitle,
              { color: colors.textPrimary, fontSize: typography.title },
            ]}
          >
            Pedido enviado!
          </Text>
          <Text
            style={[
              styles.sentSub,
              { color: colors.textSecondary, fontSize: typography.body },
            ]}
          >
            {contactName} recebeu seu pedido de ajuda. Você pode continuar usando o app com calma.
          </Text>
        </View>

        <BigButton
          title="Voltar ao início"
          variant="primary"
          onPress={() => {
            setSent(false);
            setTopic('');
            onBackHome();
          }}
        />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.titleRow}>
        <PhoneCall size={32} color={colors.primary} />
        <Text
          style={[
            styles.title,
            { color: colors.textPrimary, fontSize: typography.title },
          ]}
        >
          Chamar pessoa de confiança
        </Text>
      </View>

      {/* Card da pessoa de confiança */}
      <View
        style={[
          styles.contactCard,
          {
            backgroundColor: colors.surface,
            borderColor: accessibility.highContrast ? colors.help : colors.border,
          },
        ]}
      >
        <View
          style={[
            styles.avatar,
            {
              backgroundColor: colors.help,
              borderColor: colors.borderWarning,
            },
          ]}
        >
          <Text
            style={[
              styles.avatarLetter,
              { color: colors.textOnWarning, fontSize: typography.subtitle },
            ]}
          >
            {contactInitial}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text
            style={[
              styles.contactName,
              { color: colors.textPrimary, fontSize: typography.cardTitle },
            ]}
          >
            {contactName}
          </Text>
          <Text
            style={[
              styles.contactRole,
              { color: colors.textSecondary, fontSize: typography.small },
            ]}
          >
            Pessoa de confiança • {user?.trustedContact?.phone || ''}
          </Text>
        </View>
      </View>

      <TextField
        label="Sobre qual dúvida? (opcional)"
        value={topic}
        onChangeText={setTopic}
        placeholder="Ex: Recebi uma mensagem estranha"
      />

      <Text
        style={[
          styles.helperNote,
          { color: colors.textSecondary, fontSize: typography.small },
        ]}
      >
        {contactName} receberá seu pedido e poderá entrar em contato.
      </Text>

      <BigButton
        title="Enviar pedido de ajuda"
        variant="primary"
        onPress={handleSend}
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
        <Info size={24} color={colors.textPrimary} />
        <Text
          style={[
            styles.infoText,
            { color: colors.textPrimary, fontSize: typography.small },
          ]}
        >
          Não é um serviço de emergência. Em caso de urgência médica ou policial, ligue 190 ou 192.
        </Text>
      </View>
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
  contactCard: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontFamily: FONT_FAMILY.bold,
  },
  contactName: {
    fontFamily: FONT_FAMILY.bold,
  },
  contactRole: {
    fontFamily: FONT_FAMILY.regular,
    marginTop: 2,
  },
  helperNote: {
    fontFamily: FONT_FAMILY.regular,
    lineHeight: 22,
  },
  infoBox: {
    borderRadius: RADIUS.input,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    fontFamily: FONT_FAMILY.regular,
    flex: 1,
    lineHeight: 22,
  },
  sentContainer: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.lg,
    paddingBottom: 96,
  },
  sentCenter: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  sentCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sentTitle: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
  },
  sentSub: {
    fontFamily: FONT_FAMILY.regular,
    textAlign: 'center',
    lineHeight: 26,
  },
});
