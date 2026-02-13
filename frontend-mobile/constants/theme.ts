import { Platform } from 'react-native';

export const Colors = {
  primary: '#cc0000',
  primaryHover: '#a30000',
  background: '#f9f9f9',
  surface: '#ffffff',
  textMain: '#0f0f0f',
  textSecondary: '#333333',
  textMuted: '#606060',
  border: '#d9d9d9',
  success: '#2e7d32',
  warning: '#ed6c02',
  error: '#d32f2f',
  heroBackground: '#fff0f0',
  heroDot: '#f0d4d4',
  light: {
    text: '#0f0f0f',
    background: '#f9f9f9',
    tint: '#cc0000',
    icon: '#606060',
    tabIconDefault: '#606060',
    tabIconSelected: '#cc0000',
  },
  dark: {
    text: '#ECEDEE',
    background: '#151718',
    tint: '#ff4444',
    icon: '#9BA1A6',
    tabIconDefault: '#9BA1A6',
    tabIconSelected: '#ff4444',
  },
};

export const Fonts = Platform.select({
  ios: { sans: 'system-ui' },
  default: { sans: 'normal' },
});
