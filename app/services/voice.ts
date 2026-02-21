import * as Speech from 'expo-speech';
import { Audio } from 'expo-av';
import { LANGUAGES } from '../constants';

export class VoiceService {
  private static recording: Audio.Recording | null = null;

  // Text-to-Speech
  static async speak(text: string, language: string = 'en'): Promise<void> {
    try {
      await Speech.speak(text, {
        language: this.getLanguageCode(language),
        pitch: 1.0,
        rate: 0.8,
      });
    } catch (error) {
      console.error('Text-to-speech error:', error);
    }
  }

  static stopSpeaking(): void {
    Speech.stop();
  }

  // Speech-to-Text (Basic implementation)
  static async startListening(): Promise<void> {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      
      if (status !== 'granted') {
        throw new Error('Audio permission not granted');
      }

      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync({
        android: {
          extension: '.m4a',
          outputFormat: Audio.AndroidOutputFormat.MPEG_4,
          audioEncoder: Audio.AndroidAudioEncoder.AAC,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        ios: {
          extension: '.m4a',
          outputFormat: Audio.IOSOutputFormat.MPEG4AAC,
          audioQuality: Audio.IOSAudioQuality.MAX,
          sampleRate: 44100,
          numberOfChannels: 2,
          bitRate: 128000,
        },
        web: {
          mimeType: 'audio/webm',
          bitsPerSecond: 128000,
        },
      });
      await recording.startAsync();
      
      this.recording = recording;
    } catch (error) {
      console.error('Start listening error:', error);
      throw error;
    }
  }

  static async stopListening(): Promise<string | null> {
    try {
      if (!this.recording) {
        return null;
      }

      await this.recording.stopAndUnloadAsync();
      const uri = this.recording.getURI();
      this.recording = null;

      // Note: This is a simplified implementation
      // In a real app, you'd send the audio to a speech-to-text service
      return uri;
    } catch (error) {
      console.error('Stop listening error:', error);
      return null;
    }
  }

  // Voice command processing
  static processVoiceCommand(text: string): {
    action: string;
    parameters?: any;
  } {
    const lowerText = text.toLowerCase();

    // Scan commands
    if (lowerText.includes('scan') || lowerText.includes('check drug') || lowerText.includes('verify')) {
      return { action: 'scan_drug' };
    }

    // Question commands
    if (lowerText.includes('ask') || lowerText.includes('question') || lowerText.includes('symptoms')) {
      return { action: 'ask_question', parameters: { query: text } };
    }

    // Reminder commands
    if (lowerText.includes('reminder') || lowerText.includes('medication time')) {
      return { action: 'set_reminder' };
    }

    // History commands
    if (lowerText.includes('history') || lowerText.includes('past') || lowerText.includes('previous')) {
      return { action: 'view_history' };
    }

    // Default to general query
    return { action: 'general_query', parameters: { query: text } };
  }

  // Helper methods
  private static getLanguageCode(language: string): string {
    const languageMap: { [key: string]: string } = {
      'en': 'en-US',
      'yo': 'yo-NG',
      'ha': 'ha-Latn-NG',
      'ig': 'ig-NG',
    };

    return languageMap[language] || 'en-US';
  }

  // Voice accessibility features
  static async announceScreen(screenName: string): Promise<void> {
    const announcement = `Now on ${screenName} screen`;
    await this.speak(announcement);
  }

  static async announceAction(action: string): Promise<void> {
    await this.speak(action);
  }

  static async readAloud(text: string): Promise<void> {
    await this.speak(text);
  }
}