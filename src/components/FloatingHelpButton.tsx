import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { MessageCircleQuestion } from 'lucide-react-native';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY } from '../theme/tokens';

interface FloatingHelpButtonProps {
  onPress: () => void;
}

export function FloatingHelpButton({ onPress }: FloatingHelpButtonProps) {
  const { colors, typography } = useApp();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel="Pedir ajuda"
      style={[
        styles.button,
        {
          backgroundColor: colors.help,
          borderColor: colors.borderWarning,
        },
      ]}
    >
      <MessageCircleQuestion size={24} color={colors.textOnWarning} strokeWidth={2.4} />
      <Text
        style={[
          styles.label,
          {
            color: colors.textOnWarning,
            fontSize: Math.min(typography.label, 20),
          },
        ]}
      >
        Ajuda
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    borderRadius: 999,
    borderWidth: 2,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    elevation: 6,
    shadowColor: '#0B2A4A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
  },
  label: {
    fontFamily: FONT_FAMILY.bold,
  },
});
