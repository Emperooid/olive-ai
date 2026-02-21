# Safely-Mama AI Frontend

## Your AI Health Partner for Safe Medication & Maternal Wellness

Safely-Mama AI is a React Native mobile application built with Expo that helps Nigerian women, especially pregnant mothers and people with disabilities, verify medication authenticity, check pregnancy safety, and access AI-powered healthcare guidance.

## Features

### Core Functionality
- **🛡️ Drug Authentication**: OCR-powered prescription scanning with NAFDAC verification
- **🤱 Pregnancy Safety**: Real-time medication safety checks for pregnant women
- **🤖 AI Health Consultation**: Voice-enabled health guidance with Nigerian Pidgin support
- **⏰ Smart Reminders**: Medication scheduling with WhatsApp notifications
- **♿ Accessibility First**: Voice navigation, high contrast, haptic feedback
- **📱 Offline-First**: Key features work without internet connection

### Accessibility Features
- Screen reader compatibility
- Voice navigation and commands
- High contrast mode
- Large text support
- Haptic feedback
- Multiple language support (English, Yoruba, Hausa, Igbo, Pidgin)

## Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **State Management**: React Context API
- **Styling**: NativeWind (Tailwind CSS) + StyleSheet
- **Navigation**: Expo Router
- **Backend Integration**: Axios with https://olive-backend-bly2.onrender.com/api
- **Camera**: Expo Camera + Image Picker
- **Voice**: Expo Speech + Audio
- **Storage**: Async Storage

## Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Start the app**
```bash
npx expo start
```

In the output, you'll find options to open the app in:
- [Expo Go](https://expo.dev/go) - Scan QR code with your phone
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)

## Project Structure

```
app/
├── components/          # Reusable UI components
├── screens/            # Full screen components
├── context/            # React Context providers (Auth, App state)
├── services/           # API calls, voice, camera services
├── types/              # TypeScript type definitions
├── constants/          # App constants (colors, endpoints, etc.)
├── utils/              # Helper functions
├── hooks/              # Custom React hooks
└── _layout.tsx         # Root layout with providers
```

## Backend Integration

**API Base URL**: `https://olive-backend-bly2.onrender.com/api`

Key endpoints:
- `POST /users` - User registration
- `POST /users/login` - Authentication  
- `POST /prescriptions/{user_id}/upload` - Prescription upload
- `GET /drugs/search` - Drug database search
- `GET /drugs/{drug_name}/generics` - Generic alternatives

## Features Completed

✅ **Authentication System**: Login/register with backend integration  
✅ **Drug Scanner**: Camera integration with OCR processing  
✅ **Accessibility**: Voice navigation, high contrast, large text  
✅ **Pregnancy Safety**: Medication safety checks for pregnant women  
✅ **Offline Support**: Local storage and offline-first architecture  
✅ **Professional UI**: Clean, medical-grade interface design  

## Next Steps

🔄 **Voice Consultation**: AI health guidance with speech recognition  
🔄 **Medication Reminders**: Smart scheduling with notifications  
🔄 **Pregnancy Tracking**: Full maternal health dashboard  
🔄 **Caregiver Alerts**: Family notification system  

---

**Built for the Nigerian healthcare ecosystem with love ❤️**

*Empowering mothers, protecting families, saving lives.*
