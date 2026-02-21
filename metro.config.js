const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
 
const config = getDefaultConfig(__dirname);

// Add platform-specific resolution for SQLite
config.resolver.alias = {
  ...(config.resolver.alias || {}),
  'expo-sqlite': {
    web: './expo-sqlite.web.js',
    default: 'expo-sqlite',
  }
};

// Add platforms
config.resolver.platforms = ['ios', 'android', 'web', 'native'];
 
module.exports = withNativeWind(config, { input: './global.css' });