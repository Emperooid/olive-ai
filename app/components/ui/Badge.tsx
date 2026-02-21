import React from 'react';
import { Text, View, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS } from '../../constants';

type BadgeVariant = 'default' | 'secondary' | 'destructive' | 'success' | 'warning' | 'outline';

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export function Badge({
  variant = 'default',
  children,
  style,
  textStyle,
}: BadgeProps) {
  return (
    <View style={[styles.badge, styles[variant], style]}>
      <Text style={[styles.text, styles[`${variant}Text`], textStyle]}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  text: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
  // Variants
  default: {
    backgroundColor: COLORS.primary,
    borderColor: 'transparent',
  },
  defaultText: {
    color: COLORS.white,
  },
  secondary: {
    backgroundColor: COLORS.gray[100],
    borderColor: 'transparent',
  },
  secondaryText: {
    color: COLORS.text,
  },
  destructive: {
    backgroundColor: COLORS.danger,
    borderColor: 'transparent',
  },
  destructiveText: {
    color: COLORS.white,
  },
  success: {
    backgroundColor: COLORS.success,
    borderColor: 'transparent',
  },
  successText: {
    color: COLORS.white,
  },
  warning: {
    backgroundColor: COLORS.warning,
    borderColor: 'transparent',
  },
  warningText: {
    color: COLORS.white,
  },
  outline: {
    backgroundColor: 'transparent',
    borderColor: COLORS.gray[300],
  },
  outlineText: {
    color: COLORS.text,
  },
});