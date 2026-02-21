import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../../constants';

export interface ButtonProps {
  onPress?: (event: GestureResponderEvent) => void;
  children: React.ReactNode;
  variant?: 'default' | 'secondary' | 'destructive' | 'outline' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  gradient?: boolean;
  gradientColors?: [string, string, ...string[]];
}

export function Button({
  onPress,
  children,
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  style,
  textStyle,
  accessibilityLabel,
  accessibilityHint,
  gradient = false,
  gradientColors,
}: ButtonProps) {
  const buttonStyles = [
    styles.base,
    styles[`variant_${variant}`],
    styles[`size_${size}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    disabled && styles.textDisabled,
    textStyle,
  ];

  const content = (
    <>
      {loading && <ActivityIndicator size="small" color={getActivityIndicatorColor(variant)} style={styles.loader} />}
      <Text style={textStyles}>{children}</Text>
    </>
  );

  if (gradient && gradientColors) {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[styles.base, styles[`size_${size}`], disabled && styles.disabled, style]}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole="button"
      >
        <LinearGradient
          colors={gradientColors}
          style={styles.gradientContainer}
        >
          {content}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={buttonStyles}
      accessibilityLabel={accessibilityLabel}
      accessibilityHint={accessibilityHint}
      accessibilityRole="button"
    >
      {content}
    </TouchableOpacity>
  );
}

function getActivityIndicatorColor(variant: string): string {
  switch (variant) {
    case 'default':
      return COLORS.white;
    case 'secondary':
      return COLORS.text;
    case 'destructive':
      return COLORS.white;
    case 'outline':
      return COLORS.primary;
    case 'ghost':
      return COLORS.primary;
    case 'link':
      return COLORS.primary;
    default:
      return COLORS.white;
  }
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  gradientContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  
  // Variants
  variant_default: {
    backgroundColor: COLORS.primary,
  },
  variant_secondary: {
    backgroundColor: COLORS.gray[100],
    borderWidth: 1,
    borderColor: COLORS.gray[200],
  },
  variant_destructive: {
    backgroundColor: COLORS.danger,
  },
  variant_outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  variant_ghost: {
    backgroundColor: 'transparent',
  },
  variant_link: {
    backgroundColor: 'transparent',
    paddingHorizontal: 0,
    paddingVertical: 0,
    minHeight: 'auto',
  },

  // Sizes
  size_default: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 44,
  },
  size_sm: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 36,
    borderRadius: 6,
  },
  size_lg: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    minHeight: 52,
    borderRadius: 10,
  },
  size_icon: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    minHeight: 44,
    width: 44,
  },

  // Text styles
  text: {
    fontWeight: '600',
    textAlign: 'center',
    fontSize: 16,
  },
  text_default: {
    color: COLORS.white,
  },
  text_secondary: {
    color: COLORS.text,
  },
  text_destructive: {
    color: COLORS.white,
  },
  text_outline: {
    color: COLORS.primary,
  },
  text_ghost: {
    color: COLORS.primary,
  },
  text_link: {
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },

  // Text sizes
  textSize_default: {
    fontSize: 16,
  },
  textSize_sm: {
    fontSize: 14,
  },
  textSize_lg: {
    fontSize: 18,
  },
  textSize_icon: {
    fontSize: 16,
  },

  // States
  disabled: {
    opacity: 0.6,
  },
  textDisabled: {
    opacity: 0.6,
  },
  loader: {
    marginRight: 8,
  },
});