import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

interface PinKeypadProps {
  pin: string;
  onChangePin: (nextPin: string) => void;
  onConfirm?: () => void;
  confirmLabel?: string;
  confirmDisabled?: boolean;
}

export function PinKeypad({
  pin,
  onChangePin,
  onConfirm,
  confirmLabel = 'Confirmar',
  confirmDisabled = false,
}: PinKeypadProps) {
  const { colors, typography, accessibility } = useApp();

  const handleDigit = (digit: string) => {
    if (pin.length < 4) {
      onChangePin(pin + digit);
    }
  };

  const handleBackspace = () => {
    if (pin.length > 0) {
      onChangePin(pin.slice(0, -1));
    }
  };

  const rows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
  ];

  return (
    <View style={styles.wrapper}>
      {/* Indicador visual dos 4 dígitos */}
      <View
        style={[
          styles.dotsBox,
          {
            backgroundColor: colors.surface,
            borderColor: accessibility.highContrast ? colors.help : colors.border,
          },
        ]}
      >
        {[0, 1, 2, 3].map((idx) => {
          const filled = idx < pin.length;
          return (
            <View
              key={idx}
              style={[
                styles.dot,
                {
                  backgroundColor: filled
                    ? accessibility.highContrast
                      ? colors.help
                      : colors.textPrimary
                    : 'transparent',
                  borderColor: accessibility.highContrast
                    ? colors.help
                    : colors.border,
                },
              ]}
            />
          );
        })}
      </View>

      {/* Grade 1 a 9 */}
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((num) => (
            <TouchableOpacity
              key={num}
              activeOpacity={0.75}
              onPress={() => handleDigit(num)}
              accessibilityRole="button"
              accessibilityLabel={`Número ${num}`}
              style={[
                styles.key,
                {
                  backgroundColor: colors.surface,
                  borderColor: accessibility.highContrast
                    ? colors.help
                    : colors.border,
                },
              ]}
            >
              <Text
                style={[
                  styles.keyText,
                  { color: colors.textPrimary, fontSize: typography.subtitle },
                ]}
              >
                {num}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      ))}

      {/* Última linha: Apagar | 0 | Confirmar */}
      <View style={styles.row}>
        <TouchableOpacity
          activeOpacity={0.75}
          onPress={handleBackspace}
          accessibilityRole="button"
          accessibilityLabel="Apagar último número"
          style={[
            styles.key,
            {
              backgroundColor: colors.surface,
              borderColor: accessibility.highContrast ? colors.help : colors.border,
            },
          ]}
        >
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={1}
            style={[
              styles.actionKeyText,
              { color: colors.textPrimary, fontSize: Math.min(typography.small, 18) },
            ]}
          >
            Apagar
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          onPress={() => handleDigit('0')}
          accessibilityRole="button"
          accessibilityLabel="Número 0"
          style={[
            styles.key,
            {
              backgroundColor: colors.surface,
              borderColor: accessibility.highContrast ? colors.help : colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.keyText,
              { color: colors.textPrimary, fontSize: typography.subtitle },
            ]}
          >
            0
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.75}
          disabled={confirmDisabled || pin.length < 4}
          onPress={onConfirm}
          accessibilityRole="button"
          accessibilityLabel={confirmLabel}
          style={[
            styles.key,
            {
              backgroundColor:
                confirmDisabled || pin.length < 4
                  ? colors.disabledBg
                  : colors.primary,
              borderColor:
                confirmDisabled || pin.length < 4
                  ? colors.border
                  : colors.primary,
            },
          ]}
        >
          <Text
            adjustsFontSizeToFit
            minimumFontScale={0.72}
            numberOfLines={1}
            style={[
              styles.actionKeyText,
              {
                color:
                  confirmDisabled || pin.length < 4
                    ? colors.disabledText
                    : colors.textOnPrimary,
                fontSize: Math.min(typography.small, 18),
              },
            ]}
          >
            {confirmLabel}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
    gap: 10,
  },
  dotsBox: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 18,
    minHeight: 62,
    borderWidth: 2,
    borderRadius: RADIUS.input,
    paddingHorizontal: 20,
    marginBottom: 4,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
    width: '100%',
  },
  key: {
    flex: 1,
    minHeight: 60,
    borderRadius: RADIUS.input,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  keyText: {
    fontFamily: FONT_FAMILY.bold,
  },
  actionKeyText: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
  },
});
