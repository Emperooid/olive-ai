import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { COLORS } from '../../constants';

interface ProgressProps {
  value: number; // 0-100
  max?: number;
  style?: ViewStyle;
  trackStyle?: ViewStyle;
  indicatorStyle?: ViewStyle;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'success' | 'warning' | 'destructive';
}

export function Progress({
  value,
  max = 100,
  style,
  trackStyle,
  indicatorStyle,
  size = 'md',
  variant = 'default',
}: ProgressProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <View style={[styles.track, styles[size], trackStyle, style]}>
      <View
        style={[
          styles.indicator,
          styles[`${variant}Indicator`],
          { width: `${percentage}%` },
          indicatorStyle,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    backgroundColor: COLORS.gray[200],
    borderRadius: 9999,
    overflow: 'hidden',
  },
  indicator: {
    height: '100%',
    borderRadius: 9999,
  },
  // Sizes
  sm: {
    height: 4,
  },
  md: {
    height: 8,
  },
  lg: {
    height: 12,
  },
  // Variants
  defaultIndicator: {
    backgroundColor: COLORS.primary,
  },
  successIndicator: {
    backgroundColor: COLORS.success,
  },
  warningIndicator: {
    backgroundColor: COLORS.warning,
  },
  destructiveIndicator: {
    backgroundColor: COLORS.danger,
  },
});