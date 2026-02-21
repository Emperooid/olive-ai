import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import { DatabaseService } from './database'; // Temporarily disabled for web compatibility
import { API_BASE_URL, STORAGE_KEYS } from '../constants';
import type { 
  User, 
  Drug, 
  Prescription, 
  Reminder, 
  SymptomQuery, 
  APIResponse 
} from '../types';

// Configure axios defaults
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Helper to convert various API error shapes into a readable string
function extractErrorMessage(error: any): string {
  // axios error with response
  const data = error?.response?.data;
  if (!data) return error?.message || 'Request failed';

  // If the API returned a simple string
  if (typeof data === 'string') return data;

  // Many Python/FastAPI backends include a `detail` field which can be a string, an object or an array
  const detail = data.detail ?? data.error ?? null;
  if (detail) {
    if (typeof detail === 'string') return detail;
    if (Array.isArray(detail)) {
      // map array entries to sensible messages
      return detail
        .map((d) => {
          if (!d) return '';
          if (typeof d === 'string') return d;
          if (typeof d === 'object') {
            // common pydantic error shape: { loc, msg, type }
            if (d.msg) return d.msg;
            // try to stringify small objects
            try {
              return JSON.stringify(d);
            } catch {
              return String(d);
            }
          }
          return String(d);
        })
        .filter(Boolean)
        .join('; ');
    }

    if (typeof detail === 'object') {
      if (detail.msg) return detail.msg as string;
      try {
        return JSON.stringify(detail);
      } catch {
        return String(detail);
      }
    }
  }

  // Fallback: try to stringify the response data
  try {
    return JSON.stringify(data);
  } catch {
    return 'An unknown error occurred';
  }
}

export class APIService {
  // private static db = DatabaseService.getInstance(); // Temporarily disabled for web compatibility

  // Authentication
  static async register(userData: {
    email: string;
    password: string;
    name: string;
    phone: string;
    isPregnant?: boolean;
  }): Promise<APIResponse<{ user: User; token: string }>> {
    try {
      console.log('Sending registration data:', userData);
      // Add default pregnancy status if not provided
      const registrationData = {
        ...userData,
        isPregnant: userData.isPregnant ?? false
      };
      console.log('Final registration data:', registrationData);
      const response = await apiClient.post('/users', registrationData);

      const payload = response.data;

      // If backend returned an explicit failure payload (even with 2xx), treat as failure
      if (payload && (payload.success === false || payload.error || payload.detail)) {
        return {
          success: false,
          error: typeof payload.error === 'string' ? payload.error : extractErrorMessage({ response: { data: payload } }),
        };
      }

      // Store user in local database if present
      if (payload?.user) {
        // await this.db.saveUser(payload.user); // Temporarily disabled for web compatibility
        console.log('User storage temporarily disabled for web compatibility');
      }

      return {
        success: true,
        data: payload,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Registration failed',
      };
    }
  }

  static async login(credentials: {
    email: string;
    password: string;
  }): Promise<APIResponse<{ user: User; token: string }>> {
    try {
      const formData = new FormData();
      formData.append('username', credentials.email);
      formData.append('password', credentials.password);

      const response = await apiClient.post('/users/login', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      const payload = response.data;

      if (payload && (payload.success === false || payload.error || payload.detail)) {
        return {
          success: false,
          error: typeof payload.error === 'string' ? payload.error : extractErrorMessage({ response: { data: payload } }),
        };
      }

      // Store user in local database
      if (payload?.user) {
        // await this.db.saveUser(payload.user); // Temporarily disabled for web compatibility
        console.log('User storage temporarily disabled for web compatibility');
      }

      return {
        success: true,
        data: payload,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Login failed',
      };
    }
  }

  // Prescription scanning
  static async uploadPrescription(
    userId: string,
    imageUri: string
  ): Promise<APIResponse<Prescription>> {
    try {
      const formData = new FormData();
      formData.append('file', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'prescription.jpg',
      } as any);

      const response = await apiClient.post(`/prescriptions/${userId}/upload`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Upload failed',
      };
    }
  }

  // Drug search and verification
  static async searchDrugs(query: string): Promise<APIResponse<Drug[]>> {
    try {
      const response = await apiClient.get('/drugs/search', {
        params: { q: query },
      });

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Search failed',
      };
    }
  }

  static async getGenericAlternatives(drugName: string): Promise<APIResponse<Drug[]>> {
    try {
      const response = await apiClient.get(`/drugs/${drugName}/generics`);

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Failed to get alternatives',
      };
    }
  }

  // Reminders
  static async sendPendingReminders(): Promise<APIResponse<any>> {
    try {
      const response = await apiClient.post('/reminders/pending/send-all');

      return {
        success: true,
        data: response.data,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'Failed to send reminders',
      };
    }
  }

  // AI Symptom consultation (mock implementation)
  static async consultAI(symptoms: string, isPregnant = false): Promise<APIResponse<SymptomQuery>> {
    try {
      // This would integrate with your AI service
      // For now, returning a mock response
      const response: SymptomQuery = {
        id: Date.now().toString(),
        user_id: 'current_user',
        symptoms,
        response: `Based on your symptoms: "${symptoms}", here are some general recommendations. ${
          isPregnant ? 'Since you are pregnant, please consult with your healthcare provider for proper guidance.' : ''
        } This is not a substitute for professional medical advice.`,
        timestamp: new Date().toISOString(),
        is_voice_input: false,
      };

      return {
        success: true,
        data: response,
      };
    } catch (error: any) {
      return {
        success: false,
        error: extractErrorMessage(error) || 'AI consultation failed',
      };
    }
  }
}

// Offline storage service
export class OfflineService {
  static async saveOfflineData<T>(key: string, data: T): Promise<void> {
    try {
      const jsonData = JSON.stringify(data);
      await AsyncStorage.setItem(key, jsonData);
    } catch (error) {
      console.error('Failed to save offline data:', error);
    }
  }

  static async getOfflineData<T>(key: string): Promise<T | null> {
    try {
      const jsonData = await AsyncStorage.getItem(key);
      return jsonData ? JSON.parse(jsonData) : null;
    } catch (error) {
      console.error('Failed to get offline data:', error);
      return null;
    }
  }

  static async removeOfflineData(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(key);
    } catch (error) {
      console.error('Failed to remove offline data:', error);
    }
  }

  static async saveReminders(reminders: Reminder[]): Promise<void> {
    await this.saveOfflineData(STORAGE_KEYS.REMINDERS, reminders);
  }

  static async getReminders(): Promise<Reminder[]> {
    const reminders = await this.getOfflineData<Reminder[]>(STORAGE_KEYS.REMINDERS);
    return reminders || [];
  }
}