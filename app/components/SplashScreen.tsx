import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions, Text, TouchableOpacity } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import * as SplashScreen from 'expo-splash-screen';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../constants';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export default function VideoSplashScreen({ onFinish }: SplashScreenProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [useSimpleSplash, setUseSimpleSplash] = useState(false);

  useEffect(() => {
    // Keep the splash screen visible while we fetch resources
    SplashScreen.preventAutoHideAsync();

    // Add a timeout fallback for web or if video fails to load
    const splashTimeout = setTimeout(() => {
      console.log('Splash timeout reached - finishing splash');
      onFinish();
    }, 3000); // Reduced to 3 seconds

    // If on web, use simple splash immediately
    if (typeof window !== 'undefined') {
      console.log('Web platform detected - using simple splash');
      setUseSimpleSplash(true);
      setTimeout(() => {
        onFinish();
      }, 2000);
    }

    return () => clearTimeout(splashTimeout);
  }, [onFinish]);

  const handleVideoLoad = () => {
    console.log('Video loaded successfully');
    setIsVideoLoaded(true);
    SplashScreen.hideAsync();
  };

  const handlePlaybackStatusUpdate = (status: any) => {
    console.log('Video status update:', { didJustFinish: status.didJustFinish, positionMillis: status.positionMillis });
    if (status.didJustFinish) {
      // Video finished playing, proceed to main app
      console.log('Video finished - transitioning to app');
      onFinish();
    }
  };

  const handleVideoError = (error: any) => {
    console.log('Video error - using simple splash fallback:', error);
    setVideoError(true);
    setUseSimpleSplash(true);
    // If video fails, proceed anyway after a short delay
    setTimeout(() => {
      onFinish();
    }, 2000);
  };

  // Simple splash fallback for web or when video fails
  if (useSimpleSplash || videoError) {
    return (
      <LinearGradient
        colors={[COLORS.medical.darkBlue, COLORS.medical.blue, COLORS.medical.lightBlue]}
        style={styles.container}
      >
        <TouchableOpacity 
          style={styles.simpleSplash}
          onPress={() => {
            console.log('Simple splash tapped - finishing');
            onFinish();
          }}
        >
          <Text style={styles.splashTitle}>Olive AI</Text>
          <Text style={styles.splashSubtitle}>Your AI Healthcare Companion</Text>
          <Text style={styles.splashHint}>Tap to continue</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <Video
        source={require('../../assets/spalshvid.mp4')}
        style={styles.video}
        resizeMode={ResizeMode.COVER}
        shouldPlay={true}
        isLooping={false}
        onLoad={handleVideoLoad}
        onPlaybackStatusUpdate={handlePlaybackStatusUpdate}
        onError={handleVideoError}
        volume={1.0}
        isMuted={false}
      />
      {/* Invisible overlay for testing - tap to skip splash */}
      <View 
        style={styles.overlay}
        onTouchEnd={() => {
          console.log('Splash tapped - skipping');
          onFinish();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  video: {
    width: width,
    height: height,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    backgroundColor: 'transparent',
  },
  simpleSplash: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  splashTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 20,
    textAlign: 'center',
  },
  splashSubtitle: {
    fontSize: 18,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 60,
    textAlign: 'center',
  },
  splashHint: {
    fontSize: 16,
    color: '#FFFFFF',
    opacity: 0.7,
    textAlign: 'center',
  },
});