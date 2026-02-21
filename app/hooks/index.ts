import { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

export const useNetworkStatus = () => {
  const [isConnected, setIsConnected] = useState(true);
  const { setOfflineStatus } = useApp();

  useEffect(() => {
    // For now, assume always connected
    // TODO: Implement proper network detection
    setIsConnected(true);
    setOfflineStatus(false);
  }, [setOfflineStatus]);

  return isConnected;
};

export const useAccessibility = () => {
  const { accessibility, toggleVoice, toggleHighContrast, setTextSize } = useApp();

  return {
    ...accessibility,
    toggleVoice,
    toggleHighContrast,
    setTextSize,
  };
};

export const useVoiceAnnouncement = (text: string, enabled: boolean = true) => {
  useEffect(() => {
    if (enabled) {
      // Import VoiceService dynamically to avoid circular dependencies
      import('../services/voice').then(({ VoiceService }) => {
        VoiceService.speak(text);
      });
    }
  }, [text, enabled]);
};