import { DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { Colors } from '@/constants/theme';

const GoDIYTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: Colors.primary,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.textMain,
    border: Colors.border,
  },
};

export default function RootLayout() {
  return (
    <ThemeProvider value={GoDIYTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="tutorial/[id]" options={{ title: 'Detail Tutorial' }} />
        <Stack.Screen name="register" options={{ title: 'Daftar' }} />
      </Stack>
      <StatusBar style="dark" />
    </ThemeProvider>
  );
}
