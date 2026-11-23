import React from 'react';
import {
  KeyboardTypeOptions,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

interface TextFieldProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  maxLength?: number;
  hasError?: boolean;
  helperText?: string;
}

export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  maxLength,
  hasError = false,
  helperText,
}: TextFieldProps) {
  const { colors, typography, accessibility } = useApp();

  const borderColor = hasError
    ? colors.danger
    : accessibility.highContrast
    ? colors.help
    : colors.border;

  return (
    <View style={styles.container}>
      <Text
        style={[
          styles.label,
          { color: colors.textPrimary, fontSize: typography.body },
        ]}
      >
        {label}
      </Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={accessibility.highContrast ? '#999999' : '#7A8EA3'}
        keyboardType={keyboardType}
        maxLength={maxLength}
        style={[
          styles.input,
          {
            backgroundColor: colors.surface,
            borderColor,
            color: colors.textPrimary,
            fontSize: typography.body,
          },
        ]}
      />
      {helperText ? (
        <Text
          style={[
            styles.helper,
            {
              color: hasError ? colors.danger : colors.textSecondary,
              fontSize: typography.small,
            },
          ]}
        >
          {helperText}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 6,
  },
  label: {
    fontFamily: FONT_FAMILY.bold,
  },
  input: {
    minHeight: 60,
    borderWidth: 2,
    borderRadius: RADIUS.input,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontFamily: FONT_FAMILY.regular,
  },
  helper: {
    fontFamily: FONT_FAMILY.bold,
    marginTop: 2,
  },
});
