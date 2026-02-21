import * as ImagePicker from 'expo-image-picker';
import { Camera } from 'expo-camera';
import { Alert } from 'react-native';
import { APIService } from './api';
import type { Drug, ScanResult } from '../types';

export class DrugScanService {
  // Request camera permissions
  static async requestCameraPermission(): Promise<boolean> {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Camera Permission Required',
          'This app needs camera access to scan medications. Please enable camera permission in settings.',
          [{ text: 'OK' }]
        );
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Camera permission error:', error);
      return false;
    }
  }

  // Take photo with camera
  static async takePicture(): Promise<string | null> {
    try {
      const hasPermission = await this.requestCameraPermission();
      if (!hasPermission) return null;

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: false,
      });

      if (result.canceled) return null;
      
      return result.assets[0].uri;
    } catch (error) {
      console.error('Camera capture error:', error);
      Alert.alert('Error', 'Failed to capture image. Please try again.');
      return null;
    }
  }

  // Pick image from gallery
  static async pickFromGallery(): Promise<string | null> {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert(
          'Gallery Permission Required',
          'This app needs gallery access to select medication images.',
          [{ text: 'OK' }]
        );
        return null;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        base64: false,
      });

      if (result.canceled) return null;
      
      return result.assets[0].uri;
    } catch (error) {
      console.error('Gallery pick error:', error);
      Alert.alert('Error', 'Failed to select image. Please try again.');
      return null;
    }
  }

  // Scan and analyze medication
  static async scanMedication(
    imageUri: string, 
    userId: string,
    isPregnant: boolean = false,
    pregnancyTrimester?: 1 | 2 | 3
  ): Promise<ScanResult> {
    try {
      // Upload prescription and get OCR results
      const uploadResult = await APIService.uploadPrescription(userId, imageUri);
      
      if (!uploadResult.success || !uploadResult.data) {
        throw new Error(uploadResult.error || 'Upload failed');
      }

      const prescription = uploadResult.data;
      const detectedDrugs = prescription.detected_drugs;

      if (!detectedDrugs || detectedDrugs.length === 0) {
        return {
          is_authentic: false,
          confidence_score: 0,
          pregnancy_safe: false,
          risk_level: 'high',
          recommendations: [
            'No medications detected in the image',
            'Please ensure the image is clear and shows medication packaging',
            'Try capturing the image in better lighting'
          ]
        };
      }

      // Analyze the first detected drug
      const primaryDrug = detectedDrugs[0];
      
      // Check pregnancy safety
      const pregnancyAnalysis = isPregnant 
        ? this.analyzePregnancySafety(primaryDrug, pregnancyTrimester)
        : { safe: true, riskLevel: 'low' as const };

      // Generate recommendations
      const recommendations = this.generateRecommendations(
        primaryDrug,
        isPregnant,
        pregnancyAnalysis
      );

      return {
        is_authentic: primaryDrug.is_authentic ?? true,
        drug_info: primaryDrug,
        confidence_score: prescription.confidence_score ?? 0.8,
        pregnancy_safe: pregnancyAnalysis.safe,
        risk_level: pregnancyAnalysis.riskLevel,
        recommendations
      };

    } catch (error) {
      console.error('Scan medication error:', error);
      
      return {
        is_authentic: false,
        confidence_score: 0,
        pregnancy_safe: false,
        risk_level: 'high',
        recommendations: [
          'Failed to analyze medication',
          'Please try scanning again with better lighting',
          'Consult a healthcare provider for verification'
        ]
      };
    }
  }

  // Analyze pregnancy safety
  private static analyzePregnancySafety(
    drug: Drug,
    trimester?: 1 | 2 | 3
  ): { safe: boolean; riskLevel: 'low' | 'medium' | 'high' } {
    const category = drug.pregnancy_category;
    
    if (!category) {
      return { safe: false, riskLevel: 'medium' };
    }

    switch (category) {
      case 'A':
      case 'B':
        return { safe: true, riskLevel: 'low' };
      case 'C':
        return { safe: false, riskLevel: 'medium' };
      case 'D':
      case 'X':
        return { safe: false, riskLevel: 'high' };
      default:
        return { safe: false, riskLevel: 'medium' };
    }
  }

  // Generate recommendations based on scan results
  private static generateRecommendations(
    drug: Drug,
    isPregnant: boolean,
    pregnancyAnalysis: { safe: boolean; riskLevel: 'low' | 'medium' | 'high' }
  ): string[] {
    const recommendations: string[] = [];

    // Authenticity recommendations
    if (drug.is_authentic === false) {
      recommendations.push('⚠️ WARNING: This medication may be counterfeit');
      recommendations.push('Do not take this medication');
      recommendations.push('Report to NAFDAC and consult a licensed pharmacy');
    } else if (drug.nafdac_number) {
      recommendations.push('✅ Medication appears to be authentic (NAFDAC verified)');
    }

    // Pregnancy safety recommendations
    if (isPregnant) {
      if (pregnancyAnalysis.safe) {
        recommendations.push('✅ Generally considered safe during pregnancy');
      } else {
        switch (pregnancyAnalysis.riskLevel) {
          case 'medium':
            recommendations.push('⚠️ Use with caution during pregnancy');
            recommendations.push('Consult your healthcare provider before taking');
            break;
          case 'high':
            recommendations.push('❌ NOT RECOMMENDED during pregnancy');
            recommendations.push('Seek immediate medical advice for alternatives');
            break;
        }
      }
    }

    // General recommendations
    recommendations.push('Follow prescribed dosage instructions');
    recommendations.push('Read all warnings and side effects');
    
    if (drug.side_effects && drug.side_effects.length > 0) {
      recommendations.push(`Common side effects: ${drug.side_effects.slice(0, 3).join(', ')}`);
    }

    return recommendations;
  }

  // Get generic alternatives
  static async getGenericAlternatives(drugName: string): Promise<Drug[]> {
    try {
      const result = await APIService.getGenericAlternatives(drugName);
      return result.success ? result.data || [] : [];
    } catch (error) {
      console.error('Get alternatives error:', error);
      return [];
    }
  }

  // Show image picker options
  static showImagePickerOptions(): Promise<string | null> {
    return new Promise((resolve) => {
      Alert.alert(
        'Select Image Source',
        'How would you like to add the medication image?',
        [
          {
            text: 'Camera',
            onPress: async () => {
              const uri = await this.takePicture();
              resolve(uri);
            },
          },
          {
            text: 'Gallery',
            onPress: async () => {
              const uri = await this.pickFromGallery();
              resolve(uri);
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
            onPress: () => resolve(null),
          },
        ],
        { cancelable: true }
      );
    });
  }
}