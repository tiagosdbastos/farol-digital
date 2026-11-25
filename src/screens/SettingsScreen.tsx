import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Settings } from 'lucide-react-native';
import { BigButton } from '../components/BigButton';
import { PinKeypad } from '../components/PinKeypad';
import { TextField } from '../components/TextField';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS, SPACING } from '../theme/tokens';
import { formatPhoneBr } from '../utils/phoneMask';

export function SettingsScreen() {
  const {
    user,
    colors,
    typography,
    accessibility,
    setAccessibilitySetting,
    updateTrustedContact,
    updatePin,
    deleteAllDataLgpd,
    logout,
    speakText,
  } = useApp();

  const [editingContact, setEditingContact] = useState(false);
  const [contactName, setContactName] = useState(user?.trustedContact?.name ?? '');
  const [contactPhone, setContactPhone] = useState(user?.trustedContact?.phone ?? '');

  const [editingPin, setEditingPin] = useState(false);
  const [newPin, setNewPin] = useState('');

  const handleSaveContact = async () => {
    if (!contactName.trim() || contactPhone.replace(/\D/g, '').length < 8) {
      Alert.alert(
        'Confira os dados',
        'Informe um nome e um telefone válido para a pessoa de confiança.'
      );
      return;
    }
    await updateTrustedContact({ name: contactName, phone: contactPhone });
    setEditingContact(false);
    Alert.alert('Tudo certo!', 'Pessoa de confiança atualizada.');
  };

  const handleSavePin = async () => {
    if (newPin.length < 4) return;
    await updatePin(newPin);
    setNewPin('');
    setEditingPin(false);
    Alert.alert('Tudo certo!', 'Sua nova senha de 4 números foi salva.');
  };

  const handleDeleteLgpd = () => {
    Alert.alert(
      'Apagar meus dados',
      'Isso vai apagar seu cadastro e progresso deste aparelho. Deseja continuar?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Apagar tudo',
          style: 'destructive',
          onPress: () => {
            deleteAllDataLgpd();
          },
        },
      ]
    );
  };

  const toggleRows: {
    key: 'largeText' | 'highContrast' | 'voiceEnabled';
    label: string;
    value: boolean;
  }[] = [
    {
      key: 'largeText',
      label: 'Letra maior',
      value: accessibility.largeText,
    },
    {
      key: 'highContrast',
      label: 'Alto contraste',
      value: accessibility.highContrast,
    },
    {
      key: 'voiceEnabled',
      label: 'Ler textos em voz alta',
      value: accessibility.voiceEnabled,
    },
  ];

  return (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.titleRow}>
        <Settings size={32} color={colors.textPrimary} />
        <Text
          style={[
            styles.title,
            { color: colors.textPrimary, fontSize: typography.title },
          ]}
        >
          Ajustes
        </Text>
      </View>

      {/* Switches grandes de acessibilidade */}
      {toggleRows.map((item) => (
        <TouchableOpacity
          key={item.key}
          activeOpacity={0.85}
          onPress={() => {
            const nextVal = !item.value;
            setAccessibilitySetting(item.key, nextVal);
            if (item.key === 'voiceEnabled' && nextVal) {
              speakText('Leitura em voz alta ativada.');
            }
          }}
          accessibilityRole="switch"
          accessibilityState={{ checked: item.value }}
          style={[
            styles.toggleRow,
            {
              backgroundColor: colors.surface,
              borderColor: accessibility.highContrast ? colors.help : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.toggleLabel,
              { color: colors.textPrimary, fontSize: typography.body },
            ]}
          >
            {item.label}
          </Text>
          <Switch
            value={item.value}
            onValueChange={(val) => {
              setAccessibilitySetting(item.key, val);
              if (item.key === 'voiceEnabled' && val) {
                speakText('Leitura em voz alta ativada.');
              }
            }}
            trackColor={{
              false: accessibility.highContrast ? '#555555' : colors.progressTrack,
              true: colors.primary,
            }}
            thumbColor="#FFFFFF"
          />
        </TouchableOpacity>
      ))}

      {/* Pré-visualização ao vivo */}
      <View
        style={[
          styles.previewCard,
          {
            backgroundColor: colors.surfaceHighlight,
            borderColor: accessibility.highContrast
              ? colors.help
              : colors.borderHighlight,
            borderWidth: accessibility.highContrast ? 2 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.previewLabel,
            { color: colors.textSecondary, fontSize: typography.small },
          ]}
        >
          Pré-visualização
        </Text>
        <Text
          style={[
            styles.previewText,
            { color: colors.textPrimary, fontSize: typography.cardTitle },
          ]}
        >
          Assim ficará o seu texto.
        </Text>
      </View>

      {/* Edição de contato de confiança */}
      {editingContact ? (
        <View
          style={[
            styles.inlineCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <TextField
            label="Nome da pessoa de confiança"
            value={contactName}
            onChangeText={setContactName}
          />
          <TextField
            label="Telefone"
            value={contactPhone}
            onChangeText={(text) => setContactPhone(formatPhoneBr(text))}
            placeholder="(11)98888-1212"
            keyboardType="phone-pad"
            maxLength={14}
          />
          <BigButton
            title="Salvar contato"
            variant="primary"
            onPress={handleSaveContact}
          />
          <BigButton
            title="Cancelar"
            variant="secondary"
            onPress={() => setEditingContact(false)}
          />
        </View>
      ) : (
        <BigButton
          title="Editar contato de confiança"
          variant="secondary"
          onPress={() => {
            setContactName(user?.trustedContact?.name ?? '');
            setContactPhone(user?.trustedContact?.phone ?? '');
            setEditingContact(true);
            setEditingPin(false);
          }}
        />
      )}

      {/* Trocar senha de 4 números */}
      {editingPin ? (
        <View
          style={[
            styles.inlineCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text
            style={[
              styles.toggleLabel,
              { color: colors.textPrimary, fontSize: typography.body },
            ]}
          >
            Nova senha de 4 números
          </Text>
          <PinKeypad
            pin={newPin}
            onChangePin={setNewPin}
            onConfirm={handleSavePin}
            confirmLabel="Salvar"
          />
          <BigButton
            title="Cancelar"
            variant="secondary"
            onPress={() => {
              setNewPin('');
              setEditingPin(false);
            }}
          />
        </View>
      ) : (
        <BigButton
          title="Trocar senha"
          variant="secondary"
          onPress={() => {
            setEditingPin(true);
            setEditingContact(false);
          }}
        />
      )}

      <BigButton
        title="Apagar meus dados (LGPD)"
        variant="danger"
        onPress={handleDeleteLgpd}
      />

      <BigButton title="Sair da conta" variant="secondary" onPress={logout} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    padding: SPACING.lg,
    gap: 14,
    paddingBottom: 96,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  title: {
    fontFamily: FONT_FAMILY.bold,
  },
  toggleRow: {
    minHeight: 68,
    borderRadius: RADIUS.input,
    borderWidth: 2,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  toggleLabel: {
    fontFamily: FONT_FAMILY.bold,
    flex: 1,
  },
  previewCard: {
    borderRadius: RADIUS.card,
    padding: 18,
    gap: 6,
  },
  previewLabel: {
    fontFamily: FONT_FAMILY.regular,
  },
  previewText: {
    fontFamily: FONT_FAMILY.bold,
  },
  inlineCard: {
    borderRadius: RADIUS.card,
    borderWidth: 2,
    padding: 16,
    gap: 12,
  },
});
