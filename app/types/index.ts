// Core Types for Safely-Mama AI
export interface User {
  id: string;
  email: string;
  name?: string;
  phone?: string;
  isPregnant?: boolean;
  pregnancyTrimester?: 1 | 2 | 3;
  dueDate?: string;
  accessibilityNeeds?: string[];
  preferredLanguage?: 'en' | 'yo' | 'ha' | 'ig';
}

export interface Drug {
  id: string;
  name: string;
  brand_name?: string;
  generic_name?: string;
  nafdac_number?: string;
  manufacturer?: string;
  description?: string;
  dosage?: string;
  form?: string;
  price?: number;
  pregnancy_category?: 'A' | 'B' | 'C' | 'D' | 'X';
  pregnancy_risk?: 'Safe' | 'Caution' | 'Dangerous';
  side_effects?: string[];
  contraindications?: string[];
  is_authentic?: boolean;
  alternatives?: Drug[];
}

export interface Prescription {
  id: string;
  user_id: string;
  image_url?: string;
  extracted_text?: string;
  detected_drugs: Drug[];
  scan_date: string;
  confidence_score?: number;
}

export interface Reminder {
  id: string;
  user_id: string;
  drug_name: string;
  dosage: string;
  frequency: string;
  times: string[];
  start_date: string;
  end_date?: string;
  is_active: boolean;
  last_taken?: string;
  compliance_rate?: number;
}

export interface SymptomQuery {
  id: string;
  user_id: string;
  symptoms: string;
  response: string;
  timestamp: string;
  is_voice_input?: boolean;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export interface AppState {
  currentScreen: 'splash' | 'auth' | 'login' | 'register' | 'main' | 'scan' | 'voice' | 'reminders' | 'profile' | 'history' | 'pregnancy';
  isOffline: boolean;
  accessibility: {
    isVoiceEnabled: boolean;
    isHighContrastEnabled: boolean;
    textSize: 'small' | 'normal' | 'large' | 'extra-large';
  };
}

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface ScanResult {
  is_authentic: boolean;
  drug_info?: Drug;
  confidence_score: number;
  pregnancy_safe?: boolean;
  risk_level?: 'low' | 'medium' | 'high';
  recommendations?: string[];
}

export interface VoiceInput {
  text: string;
  confidence: number;
  language: string;
}

export interface AccessibilityOptions {
  screenReader: boolean;
  highContrast: boolean;
  largeText: boolean;
  hapticFeedback: boolean;
  voiceNavigation: boolean;
}

export type NavigationScreen = 
  | 'Home'
  | 'Scan'
  | 'Voice'
  | 'Reminders'
  | 'Profile'
  | 'Pregnancy'
  | 'History';