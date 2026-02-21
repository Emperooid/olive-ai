import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { DrugScanService } from '../services/drugScan';
import { VoiceService } from '../services/voice';
import { COLORS, PREGNANCY_CATEGORIES } from '../constants';
import type { ScanResult, Drug } from '../types';

interface ScanScreenProps {
  onBack: () => void;
}

export default function ScanScreen({ onBack }: ScanScreenProps) {
  const { user } = useAuth();
  const { accessibility } = useApp();
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [scannedImageUri, setScannedImageUri] = useState<string | null>(null);
  const [genericAlternatives, setGenericAlternatives] = useState<Drug[]>([]);

  useEffect(() => {
    if (accessibility.isVoiceEnabled) {
      VoiceService.announceScreen('Drug Scanner');
    }
  }, [accessibility.isVoiceEnabled]);

  const handleImageCapture = async (): Promise<void> => {
    try {
      setIsScanning(true);
      
      if (accessibility.isVoiceEnabled) {
        await VoiceService.speak('Opening camera to scan medication');
      }

      const imageUri = await DrugScanService.showImagePickerOptions();
      
      if (!imageUri) {
        setIsScanning(false);
        return;
      }

      setScannedImageUri(imageUri);
      
      if (accessibility.isVoiceEnabled) {
        await VoiceService.speak('Analyzing medication, please wait');
      }

      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      // Scan the medication
      const result = await DrugScanService.scanMedication(
        imageUri,
        user?.id || 'guest',
        user?.isPregnant || false,
        user?.pregnancyTrimester
      );

      setScanResult(result);
      
      // Get generic alternatives if drug is identified
      if (result.drug_info?.name) {
        const alternatives = await DrugScanService.getGenericAlternatives(result.drug_info.name);
        setGenericAlternatives(alternatives);
      }

      // Announce results
      if (accessibility.isVoiceEnabled) {
        await announceResults(result);
      }

      await Haptics.notificationAsync(
        result.is_authentic ? 
        Haptics.NotificationFeedbackType.Success : 
        Haptics.NotificationFeedbackType.Warning
      );

    } catch (error) {
      console.error('Scan error:', error);
      Alert.alert('Scan Error', 'Failed to scan medication. Please try again.');
      
      if (accessibility.isVoiceEnabled) {
        await VoiceService.speak('Scan failed, please try again');
      }
    } finally {
      setIsScanning(false);
    }
  };

  const announceResults = async (result: ScanResult): Promise<void> => {
    let announcement = '';
    
    if (result.is_authentic) {
      announcement = 'Medication appears to be authentic. ';
    } else {
      announcement = 'Warning: This medication may be counterfeit. ';
    }

    if (user?.isPregnant) {
      if (result.pregnancy_safe) {
        announcement += 'This medication is generally safe during pregnancy.';
      } else {
        announcement += 'Caution: This medication may not be safe during pregnancy. Consult your doctor.';
      }
    }

    await VoiceService.speak(announcement);
  };

  const handleNewScan = (): void => {
    setScanResult(null);
    setScannedImageUri(null);
    setGenericAlternatives([]);
  };

  const renderScanResult = (): React.JSX.Element => {
    if (!scanResult) return <></>;

    return (
      <ScrollView style={styles.resultContainer} showsVerticalScrollIndicator={false}>
        {/* Result Header */}
        <View style={[
          styles.resultHeader,
          { backgroundColor: scanResult.is_authentic ? COLORS.success : COLORS.danger }
        ]}>
          <Text style={styles.resultHeaderIcon}>
            {scanResult.is_authentic ? '✅' : '⚠️'}
          </Text>
          <Text style={[styles.resultHeaderText, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
            {scanResult.is_authentic ? 'Authentic Medication' : 'Potentially Counterfeit'}
          </Text>
        </View>

        {/* Drug Information */}
        {scanResult.drug_info && (
          <View style={styles.drugInfoCard}>
            <Text style={[styles.sectionTitle, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
              Medication Details
            </Text>
            
            <View style={styles.drugDetails}>
              <Text style={[styles.drugName, { fontSize: accessibility.textSize === 'large' ? 20 : 18 }]}>
                {scanResult.drug_info.brand_name || scanResult.drug_info.name}
              </Text>
              
              {scanResult.drug_info.generic_name && (
                <Text style={[styles.drugGeneric, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
                  Generic: {scanResult.drug_info.generic_name}
                </Text>
              )}
              
              {scanResult.drug_info.manufacturer && (
                <Text style={[styles.drugInfo, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                  Manufacturer: {scanResult.drug_info.manufacturer}
                </Text>
              )}
              
              {scanResult.drug_info.nafdac_number && (
                <Text style={[styles.drugInfo, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                  NAFDAC No: {scanResult.drug_info.nafdac_number}
                </Text>
              )}
            </View>

            {/* Confidence Score */}
            <View style={styles.confidenceContainer}>
              <Text style={[styles.confidenceLabel, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                Confidence: {Math.round(scanResult.confidence_score * 100)}%
              </Text>
              <View style={styles.confidenceBar}>
                <View 
                  style={[
                    styles.confidenceFill, 
                    { 
                      width: `${scanResult.confidence_score * 100}%`,
                      backgroundColor: scanResult.confidence_score > 0.7 ? COLORS.success : COLORS.warning
                    }
                  ]} 
                />
              </View>
            </View>
          </View>
        )}

        {/* Pregnancy Safety */}
        {user?.isPregnant && scanResult.drug_info?.pregnancy_category && (
          <View style={styles.pregnancySafetyCard}>
            <Text style={[styles.sectionTitle, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
              Pregnancy Safety
            </Text>
            
            <View style={[
              styles.pregnancyCategory,
              { backgroundColor: PREGNANCY_CATEGORIES[scanResult.drug_info.pregnancy_category]?.color || COLORS.gray[400] }
            ]}>
              <Text style={styles.pregnancyCategoryText}>
                {PREGNANCY_CATEGORIES[scanResult.drug_info.pregnancy_category]?.label || 'Unknown Category'}
              </Text>
            </View>
            
            <Text style={[styles.pregnancyDescription, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
              {PREGNANCY_CATEGORIES[scanResult.drug_info.pregnancy_category]?.description || 'Consult your healthcare provider.'}
            </Text>
          </View>
        )}

        {/* Recommendations */}
        {scanResult.recommendations && scanResult.recommendations.length > 0 && (
          <View style={styles.recommendationsCard}>
            <Text style={[styles.sectionTitle, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
              Recommendations
            </Text>
            {scanResult.recommendations.map((recommendation, index) => (
              <View key={index} style={styles.recommendationItem}>
                <Text style={styles.recommendationBullet}>•</Text>
                <Text style={[styles.recommendationText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                  {recommendation}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Generic Alternatives */}
        {genericAlternatives.length > 0 && (
          <View style={styles.alternativesCard}>
            <Text style={[styles.sectionTitle, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
              Generic Alternatives
            </Text>
            {genericAlternatives.slice(0, 3).map((drug, index) => (
              <View key={index} style={styles.alternativeItem}>
                <Text style={[styles.alternativeName, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
                  {drug.name}
                </Text>
                {drug.price && (
                  <Text style={[styles.alternativePrice, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
                    ₦{drug.price}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.newScanButton}
            onPress={handleNewScan}
            accessibilityLabel="Scan another medication"
          >
            <Text style={styles.newScanButtonText}>Scan Another</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.consultButton}
            onPress={() => {
              // TODO: Navigate to AI consultation with drug context
              Alert.alert('AI Consultation', 'Feature coming soon!');
            }}
            accessibilityLabel="Consult AI about this medication"
          >
            <Text style={styles.consultButtonText}>Ask Mama AI</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  };

  return (
    <SafeAreaView style={[styles.container, accessibility.isHighContrastEnabled && styles.highContrast]}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={onBack}
          accessibilityLabel="Go back to home screen"
        >
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { fontSize: accessibility.textSize === 'large' ? 22 : 20 }]}>
          Drug Scanner
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      {/* Content */}
      {scanResult ? (
        renderScanResult()
      ) : (
        <View style={styles.scanContainer}>
          {/* Scanned Image Preview */}
          {scannedImageUri && (
            <View style={styles.imagePreview}>
              <Image source={{ uri: scannedImageUri }} style={styles.previewImage} />
            </View>
          )}

          {/* Scan Instructions */}
          <View style={styles.instructionsCard}>
            <Text style={styles.instructionsIcon}>📱</Text>
            <Text style={[styles.instructionsTitle, { fontSize: accessibility.textSize === 'large' ? 20 : 18 }]}>
              Scan Your Medication
            </Text>
            <Text style={[styles.instructionsText, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
              Take a clear photo of your medication packaging to verify authenticity and check pregnancy safety.
            </Text>
          </View>

          {/* Scan Button */}
          <TouchableOpacity
            style={[styles.scanButton, isScanning && styles.scanButtonDisabled]}
            onPress={handleImageCapture}
            disabled={isScanning}
            accessibilityLabel="Start medication scan"
          >
            <LinearGradient
              colors={isScanning ? [COLORS.gray[400], COLORS.gray[500]] : [COLORS.primary, COLORS.primaryDark]}
              style={styles.scanButtonGradient}
            >
              {isScanning ? (
                <View style={styles.scanningContainer}>
                  <ActivityIndicator size="small" color={COLORS.white} />
                  <Text style={[styles.scanButtonText, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
                    Analyzing...
                  </Text>
                </View>
              ) : (
                <Text style={[styles.scanButtonText, { fontSize: accessibility.textSize === 'large' ? 18 : 16 }]}>
                  📷 Scan Medication
                </Text>
              )}
            </LinearGradient>
          </TouchableOpacity>

          {/* Tips */}
          <View style={styles.tipsCard}>
            <Text style={[styles.tipsTitle, { fontSize: accessibility.textSize === 'large' ? 16 : 14 }]}>
              Scanning Tips:
            </Text>
            <Text style={[styles.tipText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
              • Ensure good lighting
            </Text>
            <Text style={[styles.tipText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
              • Keep text clearly visible
            </Text>
            <Text style={[styles.tipText, { fontSize: accessibility.textSize === 'large' ? 14 : 12 }]}>
              • Include NAFDAC number if visible
            </Text>
          </View>
        </View>
      )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[200],
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
  },
  headerSpacer: {
    width: 60,
  },
  scanContainer: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  imagePreview: {
    alignItems: 'center',
    marginBottom: 20,
  },
  previewImage: {
    width: 200,
    height: 150,
    borderRadius: 10,
    resizeMode: 'cover',
  },
  instructionsCard: {
    backgroundColor: COLORS.white,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 30,
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  instructionsIcon: {
    fontSize: 48,
    marginBottom: 15,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 10,
    textAlign: 'center',
  },
  instructionsText: {
    color: COLORS.textLight,
    textAlign: 'center',
    lineHeight: 20,
  },
  scanButton: {
    borderRadius: 15,
    overflow: 'hidden',
    marginBottom: 20,
    elevation: 3,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  scanButtonDisabled: {
    opacity: 0.6,
  },
  scanButtonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 30,
    alignItems: 'center',
  },
  scanningContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  scanButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  tipsCard: {
    backgroundColor: COLORS.gray[50],
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.primary,
  },
  tipsTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 8,
  },
  tipText: {
    color: COLORS.textLight,
    marginBottom: 4,
  },
  resultContainer: {
    flex: 1,
    padding: 20,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  resultHeaderIcon: {
    fontSize: 24,
    marginRight: 10,
  },
  resultHeaderText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  drugInfoCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 15,
  },
  drugDetails: {
    marginBottom: 15,
  },
  drugName: {
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 5,
  },
  drugGeneric: {
    color: COLORS.textLight,
    marginBottom: 5,
  },
  drugInfo: {
    color: COLORS.textLight,
    marginBottom: 3,
  },
  confidenceContainer: {
    marginTop: 10,
  },
  confidenceLabel: {
    color: COLORS.textLight,
    marginBottom: 5,
  },
  confidenceBar: {
    height: 8,
    backgroundColor: COLORS.gray[200],
    borderRadius: 4,
    overflow: 'hidden',
  },
  confidenceFill: {
    height: '100%',
    borderRadius: 4,
  },
  pregnancySafetyCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  pregnancyCategory: {
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  pregnancyCategoryText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  pregnancyDescription: {
    color: COLORS.textLight,
    textAlign: 'center',
  },
  recommendationsCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  recommendationItem: {
    flexDirection: 'row',
    marginBottom: 8,
    paddingRight: 10,
  },
  recommendationBullet: {
    color: COLORS.primary,
    fontWeight: 'bold',
    marginRight: 8,
    marginTop: 2,
  },
  recommendationText: {
    flex: 1,
    color: COLORS.text,
    lineHeight: 18,
  },
  alternativesCard: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: COLORS.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  alternativeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray[100],
  },
  alternativeName: {
    color: COLORS.text,
    flex: 1,
  },
  alternativePrice: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 30,
  },
  newScanButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 0.48,
    alignItems: 'center',
  },
  newScanButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  consultButton: {
    backgroundColor: COLORS.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    flex: 0.48,
    alignItems: 'center',
  },
  consultButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
});