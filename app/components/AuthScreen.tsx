import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  SafeAreaView, 
  Image,
  StatusBar,
  Dimensions 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, APP_CONFIG } from '../constants';

interface AuthScreenProps {
  onLogin: () => void;
  onSignUp: () => void;
}

const { width, height } = Dimensions.get('window');

export default function AuthScreen({ onLogin, onSignUp }: AuthScreenProps) {
  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.medical.darkBlue} />
      <SafeAreaView className="flex-1">
        <LinearGradient
          colors={[COLORS.medical.darkBlue, COLORS.medical.blue, COLORS.medical.lightBlue]}
          className="flex-1"
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          {/* Top Section - Logo and Branding */}
          <View className="flex-1 justify-center items-center px-10">
            <View className="items-center mb-8">
              <Image 
                source={require('../../assets/images/logo.png')}
                className="w-32 h-32 mb-4 shadow-lg"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.3,
                  shadowRadius: 8,
                }}
                resizeMode="contain"
              />
            </View>
            
            <View className="items-center mb-12">
              <Text className="text-4xl font-bold text-white mb-2 text-center" 
                style={{
                  textShadowColor: 'rgba(0,0,0,0.3)',
                  textShadowOffset: { width: 0, height: 2 },
                  textShadowRadius: 4,
                }}
              >
                {APP_CONFIG.APP_NAME}
              </Text>
              <Text className="text-lg text-white opacity-90 text-center leading-6 px-5"
                style={{
                  textShadowColor: 'rgba(0,0,0,0.2)',
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 2,
                }}
              >
                {APP_CONFIG.TAGLINE}
              </Text>
            </View>
          </View>

          {/* Middle Section - Feature Highlights */}
          <View className="px-8 py-6">
            <View className="flex-row items-center mb-4 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-4">
                <Text className="text-2xl">🔍</Text>
              </View>
              <Text className="text-white text-lg font-medium flex-1"
                style={{
                  textShadowColor: 'rgba(0,0,0,0.2)',
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 2,
                }}
              >
                Instant drug verification
              </Text>
            </View>
            
            <View className="flex-row items-center mb-4 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-4">
                <Text className="text-2xl">🤖</Text>
              </View>
              <Text className="text-white text-lg font-medium flex-1"
                style={{
                  textShadowColor: 'rgba(0,0,0,0.2)',
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 2,
                }}
              >
                AI-powered health guidance
              </Text>
            </View>
            
            <View className="flex-row items-center mb-6 bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <View className="w-12 h-12 bg-white/20 rounded-full items-center justify-center mr-4">
                <Text className="text-2xl">🤱</Text>
              </View>
              <Text className="text-white text-lg font-medium flex-1"
                style={{
                  textShadowColor: 'rgba(0,0,0,0.2)',
                  textShadowOffset: { width: 0, height: 1 },
                  textShadowRadius: 2,
                }}
              >
                Pregnancy-safe recommendations
              </Text>
            </View>
          </View>

          {/* Bottom Section - Auth Buttons */}
          <View className="px-10 pb-8">
            <View className="w-full max-w-sm mx-auto">
              <TouchableOpacity
                onPress={() => {
                  console.log('Login button pressed');
                  onLogin();
                }}
                className="bg-white mb-4 py-4 rounded-3xl items-center shadow-lg"
                style={{
                  shadowColor: '#000',
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                }}
              >
                <Text className="text-blue-600 text-lg font-bold">Sign In</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  console.log('Sign up button pressed');
                  onSignUp();
                }}
                className="bg-transparent border-2 border-white mb-4 py-4 rounded-3xl items-center"
              >
                <Text className="text-white text-lg font-bold">Create Account</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                className="bg-transparent py-4 items-center"
                accessibilityLabel="Continue without account"
                accessibilityHint="Use app with limited features"
              >
                <Text className="text-white text-base underline opacity-80">Continue as Guest</Text>
              </TouchableOpacity>
            </View>
            
            <View className="mt-8 px-4">
              <Text className="text-white text-sm text-center opacity-70 italic mb-2">
                Trusted by healthcare professionals across Nigeria
              </Text>
              <Text className="text-white text-xs text-center opacity-60">Version {APP_CONFIG.APP_VERSION}</Text>
            </View>
          </View>
        </LinearGradient>
      </SafeAreaView>
    </>
  );
}