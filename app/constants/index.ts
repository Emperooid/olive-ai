// App Constants for Safely-Mama AI
export const API_BASE_URL = 'https://olive-backend-bly2.onrender.com/api';

export const ENDPOINTS = {
  AUTH: {
    REGISTER: '/users',
    LOGIN: '/users/login',
  },
  PRESCRIPTIONS: {
    UPLOAD: (userId: string) => `/prescriptions/${userId}/upload`,
  },
  DRUGS: {
    SEARCH: '/drugs/search',
    GENERICS: (drugName: string) => `/drugs/${drugName}/generics`,
  },
  REMINDERS: {
    SEND_ALL: '/reminders/pending/send-all',
  },
} as const;

export const COLORS = {
  primary: '#3B82F6', // Professional medical blue
  primaryDark: '#2563EB',
  secondary: '#8B5CF6', // Purple for AI/technology
  tertiary: '#F59E0B', // Amber for warnings
  danger: '#EF4444', // Red for dangerous medications
  warning: '#F59E0B', // Orange for caution
  success: '#10B981', // Emerald green for safe medications (keep for safety indicators)
  background: '#F8FAFC',
  backgroundDark: '#1E293B',
  text: '#1F2937',
  textLight: '#6B7280',
  white: '#FFFFFF',
  black: '#000000',
  // Medical color palette
  medical: {
    blue: '#3B82F6',
    darkBlue: '#1D4ED8',
    lightBlue: '#DBEAFE',
    purple: '#8B5CF6',
    lightPurple: '#F3E8FF',
  },
  gray: {
    50: '#F9FAFB',
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
} as const;

export const PREGNANCY_CATEGORIES = {
  A: { 
    label: 'Category A - Safe', 
    color: COLORS.success, 
    description: 'No known risks to pregnancy' 
  },
  B: { 
    label: 'Category B - Probably Safe', 
    color: COLORS.success, 
    description: 'Animal studies show no harm, limited human data' 
  },
  C: { 
    label: 'Category C - Use with Caution', 
    color: COLORS.warning, 
    description: 'Risk cannot be ruled out, use if benefit outweighs risk' 
  },
  D: { 
    label: 'Category D - Dangerous', 
    color: COLORS.danger, 
    description: 'Evidence of risk, use only if life-threatening' 
  },
  X: { 
    label: 'Category X - Contraindicated', 
    color: COLORS.danger, 
    description: 'Proven harm, contraindicated in pregnancy' 
  },
} as const;

export const LANGUAGES = {
  en: 'English',
  yo: 'Yoruba',
  ha: 'Hausa',
  ig: 'Igbo',
  pidgin: 'Nigerian Pidgin',
} as const;

export const ACCESSIBILITY_FEATURES = {
  VOICE_NAVIGATION: 'voice_navigation',
  HIGH_CONTRAST: 'high_contrast',
  LARGE_TEXT: 'large_text',
  HAPTIC_FEEDBACK: 'haptic_feedback',
  SCREEN_READER: 'screen_reader',
} as const;

export const MEDICATION_REMINDERS = {
  FREQUENCIES: [
    { value: 'once_daily', label: 'Once Daily' },
    { value: 'twice_daily', label: 'Twice Daily' },
    { value: 'three_times', label: 'Three Times Daily' },
    { value: 'four_times', label: 'Four Times Daily' },
    { value: 'as_needed', label: 'As Needed' },
    { value: 'weekly', label: 'Weekly' },
  ],
  DEFAULT_TIMES: {
    once_daily: ['08:00'],
    twice_daily: ['08:00', '20:00'],
    three_times: ['08:00', '14:00', '20:00'],
    four_times: ['08:00', '12:00', '16:00', '20:00'],
  },
} as const;

export const VOICE_COMMANDS = {
  SCAN_DRUG: ['scan medicine', 'check drug', 'verify medication'],
  ASK_QUESTION: ['ask mama', 'health question', 'symptoms'],
  SET_REMINDER: ['set reminder', 'medication time', 'pill reminder'],
  VIEW_HISTORY: ['show history', 'past scans', 'previous results'],
} as const;

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@safely_mama_auth_token',
  USER_DATA: '@safely_mama_user_data',
  ACCESSIBILITY_SETTINGS: '@safely_mama_accessibility',
  LANGUAGE_PREFERENCE: '@safely_mama_language',
  OFFLINE_DATA: '@safely_mama_offline_data',
  REMINDERS: '@safely_mama_reminders',
} as const;

export const APP_CONFIG = {
  APP_NAME: 'Olive AI',
  APP_VERSION: '1.0.0',
  TAGLINE: 'Your AI Health Partner for Safe Medication & Maternal Wellness',
  SUPPORT_EMAIL: 'support@olive-ai.com',
  PRIVACY_URL: 'https://olive-ai.com/privacy',
  TERMS_URL: 'https://olive-ai.com/terms',
} as const;

export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network connection error. Please check your internet and try again.',
  AUTHENTICATION_FAILED: 'Authentication failed. Please check your credentials.',
  CAMERA_PERMISSION: 'Camera permission is required to scan medications.',
  MICROPHONE_PERMISSION: 'Microphone permission is required for voice features.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  INVALID_PASSWORD: 'Password must be at least 8 characters long with uppercase, lowercase, number, and special character.',
  WEAK_PASSWORD: 'Password must be at least 8 characters long.',
  SCAN_FAILED: 'Failed to scan medication. Please ensure good lighting and try again.',
  UNKNOWN_DRUG: 'This medication could not be identified. Please consult a healthcare provider.',
} as const;