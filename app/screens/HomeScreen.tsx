import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { VoiceService } from '../services/voice';
import { DrugScanService } from '../services/drugScan';
// import { DatabaseService } from '../services/database'; // Temporarily disabled for web compatibility
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '../components/ui';
import { COLORS, APP_CONFIG } from '../constants';
import type { NavigationScreen } from '../types';

interface HomeScreenProps {
  onNavigate: (screen: NavigationScreen) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const { user, logout } = useAuth();
  const { accessibility, toggleVoice, isOffline } = useApp();
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // Initialize database
    const initDB = async () => {
      try {
        // const db = DatabaseService.getInstance();
        // await db.initDatabase();
        console.log('Database initialization skipped for web compatibility');
      } catch (error) {
        console.error('Failed to initialize database:', error);
      }
    };
    
    initDB();
    // Announce screen for accessibility
    if (accessibility.isVoiceEnabled) {
      VoiceService.announceScreen('Home');
    }
  }, [accessibility.isVoiceEnabled]);

  const handleVoiceToggle = async (): Promise<void> => {
    try {
      if (isListening) {
        setIsListening(false);
        const result = await VoiceService.stopListening();
        
        if (result) {
          const command = VoiceService.processVoiceCommand('ask mama about symptoms');
          handleVoiceCommand(command);
        }
      } else {
        setIsListening(true);
        await VoiceService.startListening();
        await VoiceService.speak('I\'m listening. How can I help you?');
      }
    } catch (error) {
      console.error('Voice toggle error:', error);
      Alert.alert('Voice Error', 'Failed to start voice recognition. Please check microphone permissions.');
      setIsListening(false);
    }
  };

  const handleVoiceCommand = (command: { action: string; parameters?: any }): void => {
    switch (command.action) {
      case 'scan_drug':
        onNavigate('Scan');
        break;
      case 'ask_question':
        onNavigate('Voice');
        break;
      case 'set_reminder':
        onNavigate('Reminders');
        break;
      case 'view_history':
        onNavigate('History');
        break;
      default:
        onNavigate('Voice');
    }
  };

  const handleQuickScan = async (): Promise<void> => {
    try {
      if (accessibility.isVoiceEnabled) {
        await VoiceService.announceAction('Opening camera to scan medication');
      }
      
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      onNavigate('Scan');
    } catch (error) {
      console.error('Quick scan error:', error);
    }
  };

  const handleEmergencyAction = (): void => {
    Alert.alert(
      'Emergency Features',
      'What do you need help with?',
      [
        {
          text: 'Emergency Contacts',
          onPress: () => {
            // TODO: Implement emergency contacts
            Alert.alert('Emergency Contacts', 'Feature coming soon!');
          },
        },
        {
          text: 'Nearest Pharmacy',
          onPress: () => {
            // TODO: Implement pharmacy locator
            Alert.alert('Pharmacy Locator', 'Feature coming soon!');
          },
        },
        {
          text: 'Medical Helpline',
          onPress: () => {
            // TODO: Implement medical helpline
            Alert.alert('Medical Helpline', 'Feature coming soon!');
          },
        },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const menuItems = [
    {
      title: 'Scan Medication',
      subtitle: 'Verify drug authenticity',
      icon: '📱',
      action: () => onNavigate('Scan'),
      gradient: [COLORS.medical.blue, COLORS.medical.darkBlue] as const,
    },
    {
      title: 'Talk to Mama',
      subtitle: 'AI health consultation',
      icon: '🤖',
      action: () => onNavigate('Voice'),
      gradient: [COLORS.secondary, '#6B46C1'] as const,
    },
    {
      title: 'Medication Reminders',
      subtitle: 'Manage your schedule',
      icon: '⏰',
      action: () => onNavigate('Reminders'),
      gradient: [COLORS.tertiary, '#D97706'] as const,
    },
    {
      title: user?.isPregnant ? 'Pregnancy Tracker' : 'Health Profile',
      subtitle: user?.isPregnant ? 'Monitor your journey' : 'Manage your health',
      icon: user?.isPregnant ? '🤱' : '👤',
      action: () => onNavigate('Profile'),
      gradient: ['#EC4899', '#BE185D'] as const,
    },
  ];

  return (
    <SafeAreaView style={[styles.container, accessibility.isHighContrastEnabled && styles.highContrast]}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
      
      {/* Header */}
      <LinearGradient colors={[COLORS.medical.blue, COLORS.medical.darkBlue]} style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={[styles.greeting, { fontSize: accessibility.textSize === 'large' ? 20 : 16 }]}>
              Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 18 ? 'Afternoon' : 'Evening'}
            </Text>
            <Text style={[styles.userName, { fontSize: accessibility.textSize === 'large' ? 26 : 22 }]}>
              {user?.name || 'Mama'} 👋
            </Text>
          </View>
          
          <View style={styles.headerActions}>
            {isOffline && (
              <Badge variant="warning">
                📶 Offline
              </Badge>
            )}
            
            <TouchableOpacity
              style={[styles.voiceButton, isListening && styles.voiceButtonActive]}
              onPress={handleVoiceToggle}
              accessibilityLabel="Toggle voice assistant"
              accessibilityHint="Double tap to enable voice commands"
            >
              <Text style={styles.voiceButtonText}>
                {isListening ? '🎙️' : '🔊'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        {user?.isPregnant && (
          <View style={styles.pregnancyBanner}>
            <Badge variant="success">
              🤱 Trimester {user.pregnancyTrimester || 1}
            </Badge>
            <Text style={styles.pregnancyText}>
              Special care mode active
            </Text>
          </View>
        )}
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Button
          variant="outline"
          size="sm"
          onPress={handleEmergencyAction}
          style={StyleSheet.flatten([styles.quickActionButton, styles.emergencyButton])}
        >
          <Text style={styles.quickActionIcon}>🚨</Text>
          <Text style={[styles.quickActionText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
            Emergency
          </Text>
        </Button>
        
        <Button
          variant="default"
          size="sm"
          onPress={handleQuickScan}
          style={StyleSheet.flatten([styles.quickActionButton, styles.scanButton])}
        >
          <Text style={styles.quickActionIcon}>📷</Text>
          <Text style={[styles.quickActionText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
            Quick Scan
          </Text>
        </Button>
        
        <Button
          variant="secondary"
          size="sm"
          onPress={() => onNavigate('History')}
          style={StyleSheet.flatten([styles.quickActionButton, styles.historyButton])}
        >
          <Text style={styles.quickActionIcon}>📋</Text>
          <Text style={[styles.quickActionText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
            History
          </Text>
        </Button>
      </View>

      {/* Main Menu */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        {menuItems.map((item, index) => (
          <Card key={index} style={styles.menuItemContainer} padding={false}>
            <TouchableOpacity
              onPress={item.action}
              accessibilityLabel={`${item.title}: ${item.subtitle}`}
            >
              <LinearGradient colors={item.gradient} style={styles.menuItem}>
                <CardContent>
                  <View style={styles.menuItemContent}>
                    <Text style={styles.menuItemIcon}>{item.icon}</Text>
                    <View style={styles.menuItemText}>
                      <Text style={[styles.menuItemTitle, { fontSize: accessibility.textSize === 'large' ? 20 : 18 }]}>
                        {item.title}
                      </Text>
                      <Text style={[styles.menuItemSubtitle, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
                        {item.subtitle}
                      </Text>
                    </View>
                    <Text style={styles.menuItemArrow}>▶</Text>
                  </View>
                </CardContent>
              </LinearGradient>
            </TouchableOpacity>
          </Card>
        ))}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={[styles.footerText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
          {APP_CONFIG.TAGLINE}
        </Text>
        <TouchableOpacity onPress={logout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  highContrast: {
    backgroundColor: COLORS.black,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  greeting: {
    color: COLORS.white,
    opacity: 0.9,
    marginBottom: 5,
  },
  userName: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  offlineIndicator: {
    backgroundColor: COLORS.warning,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 10,
  },
  offlineText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  voiceButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    padding: 10,
    minWidth: 40,
    alignItems: 'center',
  },
  voiceButtonActive: {
    backgroundColor: COLORS.white,
  },
  voiceButtonText: {
    fontSize: 18,
  },
  pregnancyBanner: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 10,
    padding: 10,
    marginTop: 5,
  },
  pregnancyText: {
    color: COLORS.white,
    fontSize: 14,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  quickActionButton: {
    alignItems: 'center',
    padding: 15,
    borderRadius: 15,
    minWidth: 80,
  },
  emergencyButton: {
    backgroundColor: COLORS.danger,
  },
  scanButton: {
    backgroundColor: COLORS.primary,
  },
  historyButton: {
    backgroundColor: COLORS.secondary,
  },
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  quickActionText: {
    color: COLORS.white,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItemContainer: {
    marginBottom: 15,
    borderRadius: 15,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  menuItem: {
    padding: 20,
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemIcon: {
    fontSize: 30,
    marginRight: 15,
  },
  menuItemText: {
    flex: 1,
  },
  menuItemTitle: {
    color: COLORS.white,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  menuItemSubtitle: {
    color: COLORS.white,
    opacity: 0.9,
  },
  menuItemArrow: {
    color: COLORS.white,
    fontSize: 16,
    opacity: 0.7,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.gray[200],
  },
  footerText: {
    color: COLORS.textLight,
    textAlign: 'center',
    marginBottom: 10,
  },
  logoutButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  logoutText: {
    color: COLORS.danger,
    fontWeight: 'bold',
  },
});