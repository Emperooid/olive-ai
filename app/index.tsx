import React, { useState, useEffect } from 'react';
import { View, Text } from "react-native";
import VideoSplashScreen from './components/SplashScreen';
import AuthScreen from './components/AuthScreen';
import LoginForm from './components/LoginForm';
import RegisterForm from './components/RegisterForm';
import HomeScreen from './screens/HomeScreen';
import ScanScreen from './screens/ScanScreen';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider, useApp } from './context/AppContext';
import type { NavigationScreen } from './types';

function AppContent() {
  const { isAuthenticated, loading } = useAuth();
  const { currentScreen, setCurrentScreen } = useApp();
  const [showSplash, setShowSplash] = useState(true);

  console.log('AppContent render - isAuthenticated:', isAuthenticated, 'currentScreen:', currentScreen, 'loading:', loading, 'showSplash:', showSplash);

  useEffect(() => {
    console.log('useEffect triggered - loading:', loading, 'showSplash:', showSplash, 'isAuthenticated:', isAuthenticated);
    
    // Only manage screen navigation when not showing splash and not loading
    if (!showSplash && !loading) {
      console.log('Ready to navigate - isAuthenticated:', isAuthenticated, 'currentScreen:', currentScreen);
      
      if (isAuthenticated && currentScreen !== 'main') {
        console.log('User is authenticated, navigating to main');
        setCurrentScreen('main');
      } else if (!isAuthenticated && !['auth', 'login', 'register'].includes(currentScreen)) {
        // Only set to auth if not already on an auth-related screen
        console.log('User not authenticated, navigating to auth');
        setCurrentScreen('auth');
      }
    }
  }, [loading, isAuthenticated, showSplash]); // Removed currentScreen from dependencies to prevent loops

  const handleSplashFinish = () => {
    console.log('Splash finished - transitioning to app');
    // Add a small delay to ensure auth context finishes loading
    setTimeout(() => {
      setShowSplash(false);
    }, 100);
  };

  const handleLogin = () => {
    console.log('handleLogin called, current screen:', currentScreen);
    console.log('Setting screen to login');
    setCurrentScreen('login');
  };

  const handleSignUp = () => {
    console.log('handleSignUp called, current screen:', currentScreen);
    console.log('Setting screen to register');
    setCurrentScreen('register');
  };

  const handleBackToAuth = () => {
    setCurrentScreen('auth');
  };

  const handleLoginSuccess = () => {
    setCurrentScreen('main');
  };

  const handleNavigateToScreen = (screen: NavigationScreen) => {
    setCurrentScreen(screen.toLowerCase() as any);
  };

  const handleBackToHome = () => {
    setCurrentScreen('main');
  };

  // Show splash screen first
  if (showSplash) {
    return <VideoSplashScreen onFinish={handleSplashFinish} />;
  }

  // Show loading if authenticating
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  // Authentication screens
  if (!isAuthenticated) {
    console.log('Rendering auth flow - currentScreen:', currentScreen);
    
    if (currentScreen === 'login') {
      console.log('Rendering LoginForm');
      return <LoginForm onBack={handleBackToAuth} onLoginSuccess={handleLoginSuccess} />;
    }

    if (currentScreen === 'register') {
      console.log('Rendering RegisterForm');
      return <RegisterForm onBack={handleBackToAuth} onRegisterSuccess={handleLoginSuccess} />;
    }

    console.log('Rendering AuthScreen');
    return <AuthScreen onLogin={handleLogin} onSignUp={handleSignUp} />;
  }

  // Main app screens
  switch (currentScreen) {
    case 'scan':
      return <ScanScreen onBack={handleBackToHome} />;
    
    case 'voice':
      // TODO: Create VoiceScreen component
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Voice Screen Coming Soon!</Text>
        </View>
      );
    
    case 'reminders':
      // TODO: Create RemindersScreen component
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Reminders Screen Coming Soon!</Text>
        </View>
      );
    
    case 'profile':
      // TODO: Create ProfileScreen component
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Profile Screen Coming Soon!</Text>
        </View>
      );
    
    case 'history':
      // TODO: Create HistoryScreen component
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>History Screen Coming Soon!</Text>
        </View>
      );
    
    case 'pregnancy':
      // TODO: Create PregnancyScreen component
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>Pregnancy Tracker Coming Soon!</Text>
        </View>
      );
    
    default:
      return <HomeScreen onNavigate={handleNavigateToScreen} />;
  }
}

export default function Index() {
  return (
    <AuthProvider>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </AuthProvider>
  );
}
