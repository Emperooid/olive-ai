import React from 'react';
import { View, Text, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { COLORS } from '../../constants';

type AlertVariant = 'default' | 'destructive' | 'warning' | 'success' | 'info';

interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: React.ReactNode;
  style?: ViewStyle;
  titleStyle?: TextStyle;
  descriptionStyle?: TextStyle;
}

export function Alert({
  variant = 'default',
  title,
  children,
  style,
  titleStyle,
  descriptionStyle,
}: AlertProps) {
  return (
    <View style={[styles.alert, styles[variant], style]}>
      {title && (
        <Text style={[styles.title, styles[`${variant}Title`], titleStyle]}>
          {title}
        </Text>
      )}
      <Text style={[styles.description, styles[`${variant}Description`], descriptionStyle]}>
        {children}
      </Text>
    </View>
  );
}

interface AlertTitleProps {
  children: React.ReactNode;
  style?: TextStyle;
}

export function AlertTitle({ children, style }: AlertTitleProps) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

interface AlertDescriptionProps {
  children: React.ReactNode;
  style?: TextStyle;
}

export function AlertDescription({ children, style }: AlertDescriptionProps) {
  return <Text style={[styles.description, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  alert: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
  },
  // Default variant
  default: {
    backgroundColor: COLORS.gray[50],
    borderColor: COLORS.gray[200],
  },
  defaultTitle: {
    color: COLORS.text,
  },
  defaultDescription: {
    color: COLORS.gray[700],
  },
  // Destructive variant
  destructive: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FECACA',
  },
  destructiveTitle: {
    color: '#991B1B',
  },
  destructiveDescription: {
    color: '#B91C1C',
  },
  // Warning variant
  warning: {
    backgroundColor: '#FFFBEB',
    borderColor: '#FED7AA',
  },
  warningTitle: {
    color: '#92400E',
  },
  warningDescription: {
    color: '#D97706',
  },
  // Success variant
  success: {
    backgroundColor: '#F0FDF4',
    borderColor: '#BBF7D0',
  },
  successTitle: {
    color: '#166534',
  },
  successDescription: {
    color: '#15803D',
  },
  // Info variant
  info: {
    backgroundColor: '#EFF6FF',
    borderColor: '#BFDBFE',
  },
  infoTitle: {
    color: '#1E40AF',
  },
  infoDescription: {
    color: '#2563EB',
  },
});