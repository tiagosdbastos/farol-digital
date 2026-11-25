import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'help' | 'danger' | 'success';

interface BigButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export function BigButton({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  icon,
  style,
}: BigButtonProps) {
  const { colors, typography, accessibility } = useApp();

  const getColors = () => {
    if (disabled) {
      return {
        bg: colors.disabledBg,
        text: colors.disabledText,
        border: colors.border,
        borderWidth: accessibility.highContrast ? 2 : 0,
      };
    }

    switch (variant) {
      case 'secondary':
        return {
          bg: colors.surface,
          text: colors.textPrimary,
          border: accessibility.highContrast ? colors.help : colors.primary,
          borderWidth: 2,
        };
      case 'help':
        return {
          bg: colors.help,
          text: colors.textOnWarning,
          border: colors.borderWarning,
          borderWidth: accessibility.highContrast ? 2 : 1,
        };
      case 'danger':
        return {
          bg: colors.danger,
          text: '#FFFFFF',
          border: accessibility.highContrast ? '#FFFFFF' : colors.danger,
          borderWidth: accessibility.highContrast ? 2 : 0,
        };
      case 'success':
        return {
          bg: colors.success,
          text: '#FFFFFF',
          border: accessibility.highContrast ? '#FFFFFF' : colors.success,
          borderWidth: accessibility.highContrast ? 2 : 0,
        };
      case 'primary':
      default:
        return {
          bg: colors.primary,
          text: colors.textOnPrimary,
          border: colors.primary,
          borderWidth: 0,
        };
    }
  };

  const palette = getColors();

  return (
    <TouchableOpacity
      activeOpacity={0.82}
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      accessibilityLabel={title}
      style={[
        styles.button,
        {
          backgroundColor: palette.bg,
          borderColor: palette.border,
          borderWidth: palette.borderWidth,
        },
        style,
      ]}
    >
      {icon ? <View style={styles.iconWrap}>{icon}</View> : null}
      <Text
        adjustsFontSizeToFit
        minimumFontScale={0.78}
        numberOfLines={2}
        style={[
          styles.label,
          {
            color: palette.text,
            fontSize: typography.button,
          },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 64,
    borderRadius: RADIUS.button,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  iconWrap: {
    marginRight: 10,
  },
  label: {
    fontFamily: FONT_FAMILY.bold,
    textAlign: 'center',
    flexShrink: 1,
  },
});
