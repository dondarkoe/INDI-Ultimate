// metro.config.js
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
const path = require('path');
const { FileStore } = require('metro-cache');

// Get default Expo config first - this includes expo-router settings
const config = getDefaultConfig(__dirname);

// Fix for "Cannot use import.meta outside a module" error
// Disable package.json:exports resolution to avoid ESM issues
config.resolver.unstable_enablePackageExports = false;

// Use a stable on-disk store (shared across web/android)
const root = process.env.METRO_CACHE_ROOT || path.join(__dirname, '.metro-cache');
config.cacheStores = [
  new FileStore({ root: path.join(root, 'cache') }),
];

// Reduce the number of workers to decrease resource usage
config.maxWorkers = 2;

// Wrap with NativeWind - this preserves existing config
module.exports = withNativeWind(config, { input: './global.css' });
