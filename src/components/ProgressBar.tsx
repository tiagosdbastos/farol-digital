import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useApp } from '../context/AppContext';
import { FONT_FAMILY, RADIUS } from '../theme/tokens';

interface ProgressBarProps {
  progress: number; // 0 a 1
  label?: string;
}

export function ProgressBar({ progress, label }: ProgressBarProps) {
  const { colors, typography } = useApp();
  const clamped = Math.max(0, Math.min(1, progress));

  return (
    <View style={styles.container}>
      {label ? (
        <Text
          style={[
            styles.label,
            { color: colors.textPrimary, fontSize: typography.label },
          ]}
        >
          {label}
        </Text>
      ) : null}
      <View
        style={[
          styles.track,
          { backgroundColor: colors.progressTrack },
        ]}
      >
        <View
          style={[
            styles.fill,
            {
              width: `${Math.round(clamped * 100)}%`,
              backgroundColor: colors.progressFill,
            },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 8,
  },
  label: {
    fontFamily: FONT_FAMILY.bold,
  },
  track: {
    height: 18,
    borderRadius: RADIUS.pill,
    overflow: 'hidden',
    width: '100%',
  },
  fill: {
    height: '100%',
    borderRadius: RADIUS.pill,
  },
});
