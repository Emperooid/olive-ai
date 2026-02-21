import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS, ACCESSIBILITY_FEATURES } from '../constants';
import type { AppState, AccessibilityOptions } from '../types';

interface AppContextType extends AppState {
  setCurrentScreen: (screen: AppState['currentScreen']) => void;
  setOfflineStatus: (isOffline: boolean) => void;
  updateAccessibilitySettings: (settings: Partial<AppState['accessibility']>) => Promise<void>;
  toggleVoice: () => Promise<void>;
  toggleHighContrast: () => Promise<void>;
  setTextSize: (size: AppState['accessibility']['textSize']) => Promise<void>;
}

type AppAction =
  | { type: 'SET_CURRENT_SCREEN'; payload: AppState['currentScreen'] }
  | { type: 'SET_OFFLINE_STATUS'; payload: boolean }
  | { type: 'UPDATE_ACCESSIBILITY'; payload: AppState['accessibility'] };

const initialState: AppState = {
  currentScreen: 'auth', // Start with auth instead of splash since splash is managed separately
  isOffline: false,
  accessibility: {
    isVoiceEnabled: false,
    isHighContrastEnabled: false,
    textSize: 'normal',
  },
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  console.log('AppContext action:', action.type, action.payload);
  switch (action.type) {
    case 'SET_CURRENT_SCREEN':
      console.log('Setting current screen to:', action.payload);
      return { ...state, currentScreen: action.payload };
    
    case 'SET_OFFLINE_STATUS':
      return { ...state, isOffline: action.payload };
    
    case 'UPDATE_ACCESSIBILITY':
      return { ...state, accessibility: action.payload };
    
    default:
      return state;
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

interface AppProviderProps {
  children: ReactNode;
}

export const AppProvider: React.FC<AppProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load stored settings on app start
  useEffect(() => {
    loadStoredSettings();
  }, []);

  const loadStoredSettings = async (): Promise<void> => {
    try {
      const storedSettings = await AsyncStorage.getItem(STORAGE_KEYS.ACCESSIBILITY_SETTINGS);
      
      if (storedSettings) {
        const accessibility = JSON.parse(storedSettings);
        dispatch({ type: 'UPDATE_ACCESSIBILITY', payload: accessibility });
      }
    } catch (error) {
      console.error('Failed to load stored settings:', error);
    }
  };

  const setCurrentScreen = (screen: AppState['currentScreen']): void => {
    dispatch({ type: 'SET_CURRENT_SCREEN', payload: screen });
  };

  const setOfflineStatus = (isOffline: boolean): void => {
    dispatch({ type: 'SET_OFFLINE_STATUS', payload: isOffline });
  };

  const updateAccessibilitySettings = async (settings: Partial<AppState['accessibility']>): Promise<void> => {
    try {
      const newAccessibility = { ...state.accessibility, ...settings };
      
      // Store updated settings
      await AsyncStorage.setItem(
        STORAGE_KEYS.ACCESSIBILITY_SETTINGS,
        JSON.stringify(newAccessibility)
      );
      
      dispatch({ type: 'UPDATE_ACCESSIBILITY', payload: newAccessibility });
    } catch (error) {
      console.error('Update accessibility settings error:', error);
    }
  };

  const toggleVoice = async (): Promise<void> => {
    await updateAccessibilitySettings({
      isVoiceEnabled: !state.accessibility.isVoiceEnabled,
    });
  };

  const toggleHighContrast = async (): Promise<void> => {
    await updateAccessibilitySettings({
      isHighContrastEnabled: !state.accessibility.isHighContrastEnabled,
    });
  };

  const setTextSize = async (size: AppState['accessibility']['textSize']): Promise<void> => {
    await updateAccessibilitySettings({ textSize: size });
  };

  const value: AppContextType = {
    ...state,
    setCurrentScreen,
    setOfflineStatus,
    updateAccessibilitySettings,
    toggleVoice,
    toggleHighContrast,
    setTextSize,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};