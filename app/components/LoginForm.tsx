import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { validateEmail, validatePassword } from '../utils';
import { COLORS, ERROR_MESSAGES } from '../constants';

interface LoginFormProps {
  onBack: () => void;
  onLoginSuccess: () => void;
}

export default function LoginForm({ onBack, onLoginSuccess }: LoginFormProps) {
  const { login, loading, error, clearError } = useAuth();
  const { accessibility } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    clearError();
    
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (!validateEmail(email)) {
      Alert.alert('Error', ERROR_MESSAGES.INVALID_EMAIL);
      return;
    }

    const success = await login(email, password);
    if (success) {
      onLoginSuccess();
    }
  };

  return (
    <SafeAreaView style={[styles.container, accessibility.isHighContrastEnabled && styles.highContrast]}>
      <LinearGradient colors={[COLORS.medical.blue, COLORS.medical.darkBlue]} style={styles.gradient}>
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={onBack}>
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>
            <Text style={[styles.title, { fontSize: accessibility.textSize === 'large' ? 26 : 22 }]}>
              Log In
            </Text>
            <Text style={[styles.subtitle, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
              Welcome back to Safely-Mama AI
            </Text>
          </View>

          <View style={styles.form}>
            {error && (
              <View style={styles.errorContainer}>
                <Text style={[styles.errorText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                  {typeof error === 'string' ? error : JSON.stringify(error)}
                </Text>
              </View>
            )}

            <TextInput
              style={[
                styles.input,
                { fontSize: accessibility.textSize === 'large' ? 18 : 16 },
                accessibility.isHighContrastEnabled && styles.inputHighContrast
              ]}
              placeholder="Email"
              placeholderTextColor={accessibility.isHighContrastEnabled ? COLORS.gray[400] : "#ccc"}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              accessibilityLabel="Email input"
              accessibilityHint="Enter your email address"
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={[
                  styles.passwordInput,
                  { fontSize: accessibility.textSize === 'large' ? 18 : 16 },
                  accessibility.isHighContrastEnabled && styles.inputHighContrast
                ]}
                placeholder="Password"
                placeholderTextColor={accessibility.isHighContrastEnabled ? COLORS.gray[400] : "#ccc"}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                accessibilityLabel="Password input"
                accessibilityHint="Enter your password"
              />
              <TouchableOpacity
                style={styles.showPasswordButton}
                onPress={() => setShowPassword(!showPassword)}
                accessibilityLabel={showPassword ? "Hide password" : "Show password"}
              >
                <Text style={styles.showPasswordText}>
                  {showPassword ? "👁️" : "👁️‍🗨️"}
                </Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
                { minHeight: accessibility.textSize === 'large' ? 55 : 50 }
              ]}
              onPress={handleLogin}
              disabled={loading}
              accessibilityLabel="Login button"
              accessibilityHint="Double tap to log in"
            >
              <Text style={[styles.loginButtonText, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
                {loading ? 'Logging in...' : 'Log In'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={[styles.forgotPasswordText, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
                Forgot Password?
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  highContrast: {
    backgroundColor: COLORS.black,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 40,
    paddingTop: 60,
  },
  header: {
    marginBottom: 40,
  },
  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 20,
  },
  backButtonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.white,
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.white,
    opacity: 0.9,
    textAlign: 'center',
  },
  form: {
    flex: 1,
  },
  errorContainer: {
    backgroundColor: 'rgba(244, 67, 54, 0.1)',
    borderWidth: 1,
    borderColor: COLORS.danger,
    borderRadius: 8,
    padding: 10,
    marginBottom: 15,
  },
  errorText: {
    color: COLORS.danger,
    textAlign: 'center',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    marginBottom: 15,
    color: COLORS.text,
  },
  inputHighContrast: {
    backgroundColor: COLORS.white,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  passwordContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  passwordInput: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 15,
    paddingRight: 50,
    color: COLORS.text,
  },
  showPasswordButton: {
    position: 'absolute',
    right: 15,
    top: 15,
    padding: 5,
  },
  showPasswordText: {
    fontSize: 18,
  },
  loginButton: {
    backgroundColor: COLORS.white,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    minHeight: 50,
    justifyContent: 'center',
  },
  disabledButton: {
    opacity: 0.6,
  },
  loginButtonText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  forgotPassword: {
    alignItems: 'center',
    padding: 10,
  },
  forgotPasswordText: {
    color: COLORS.white,
    textDecorationLine: 'underline',
  },
});