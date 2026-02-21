import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import * as SplashScreen from 'expo-splash-screen';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export default function VideoSplashScreen({ onFinish }: SplashScreenProps) {
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // Keep the splash screen visible while we fetch resources
    SplashScreen.preventAutoHideAsync();

    // Add a timeout fallback for web or if video fails to load
    const splashTimeout = setTimeout(() => {
      console.log('Splash timeout reached - finishing splash');
      onFinish();
    }, 5000); // 5 seconds fallback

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
    console.log('Video error - using fallback:', error);
    // If video fails, proceed anyway after a short delay
    setTimeout(() => {
      onFinish();
    }, 2000);
  };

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
        volume={1.0}
        isMuted={false}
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
});