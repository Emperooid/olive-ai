import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { APIService } from '../services/api';
import { STORAGE_KEYS } from '../constants';
import type { AuthState, User } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: RegisterData) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
  clearError: () => void;
}

interface RegisterData {
  email: string;
  password: string;
  name?: string;
  phone?: string;
  isPregnant?: boolean;
  pregnancyTrimester?: 1 | 2 | 3;
}

type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'CLEAR_ERROR' }
  | { type: 'LOGIN_SUCCESS'; payload: { user: User; token: string } }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_USER'; payload: User };

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
};

const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload, error: null };
    
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        loading: false,
        error: null,
      };
    
    case 'LOGOUT':
      return initialState;
    
    case 'UPDATE_USER':
      return {
        ...state,
        user: action.payload,
      };
    
    default:
      return state;
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load stored auth data on app start
  useEffect(() => {
    loadStoredAuthData();
  }, []);

  const loadStoredAuthData = async (): Promise<void> => {
    try {
      console.log('AuthContext: Starting to load stored auth data');
      dispatch({ type: 'SET_LOADING', payload: true });
      
      const [storedToken, storedUserData] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
        AsyncStorage.getItem(STORAGE_KEYS.USER_DATA),
      ]);

      console.log('AuthContext: Stored token exists:', !!storedToken);
      console.log('AuthContext: Stored user data exists:', !!storedUserData);

      if (storedToken && storedUserData) {
        const user = JSON.parse(storedUserData);
        console.log('AuthContext: Restoring user session for:', user.email);
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { user, token: storedToken },
        });
      } else {
        console.log('AuthContext: No stored auth data found');
      }
    } catch (error) {
      console.error('Failed to load stored auth data:', error);
    } finally {
      console.log('AuthContext: Finished loading auth data, setting loading to false');
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const result = await APIService.login({ email, password });
      
      if (!result.success || !result.data) {
        const errorMsg = result.error || 'Login failed';
        console.log('Login error - type:', typeof errorMsg, 'value:', errorMsg);
        
        // Ensure error is always a string
        const safeErrorMsg = typeof errorMsg === 'string' ? errorMsg : 
                           typeof errorMsg === 'object' ? JSON.stringify(errorMsg) : 
                           String(errorMsg);
        
        dispatch({ type: 'SET_ERROR', payload: safeErrorMsg });
        return false;
      }

      const { user, token } = result.data;

      // Store auth data
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token),
        AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user)),
      ]);

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user, token },
      });

      return true;
    } catch (error) {
      console.error('Login error:', error);
      const errorMsg = 'Login failed. Please try again.';
      console.log('Login catch error - type:', typeof errorMsg, 'value:', errorMsg);
      dispatch({ type: 'SET_ERROR', payload: errorMsg });
      return false;
    }
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });

      const result = await APIService.register(userData);
      
      if (!result.success || !result.data) {
        const errorMsg = result.error || 'Registration failed';
        console.log('Register error - type:', typeof errorMsg, 'value:', errorMsg);
        
        // Ensure error is always a string
        const safeErrorMsg = typeof errorMsg === 'string' ? errorMsg : 
                           typeof errorMsg === 'object' ? JSON.stringify(errorMsg) : 
                           String(errorMsg);
        
        dispatch({ type: 'SET_ERROR', payload: safeErrorMsg });
        return false;
      }

      const { user, token } = result.data;

      // Store auth data
      await Promise.all([
        AsyncStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token),
        AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user)),
      ]);

      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user, token },
      });

      return true;
    } catch (error) {
      console.error('Registration error:', error);
      const errorMsg = 'Registration failed. Please try again.';
      console.log('Register catch error - type:', typeof errorMsg, 'value:', errorMsg);
      dispatch({ type: 'SET_ERROR', payload: errorMsg });
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    try {
      // Clear stored data
      await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN),
        AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA),
      ]);

      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const updateUser = async (userData: Partial<User>): Promise<void> => {
    try {
      if (!state.user) return;

      const updatedUser = { ...state.user, ...userData };
      
      // Store updated user data
      await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(updatedUser));
      
      dispatch({ type: 'UPDATE_USER', payload: updatedUser });
    } catch (error) {
      console.error('Update user error:', error);
    }
  };

  const clearError = (): void => {
    dispatch({ type: 'CLEAR_ERROR' });
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    updateUser,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};