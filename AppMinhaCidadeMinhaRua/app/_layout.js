import { Stack } from 'expo-router';
import { MenuProvider } from 'react-native-popup-menu'; // 1. Importe o Provider

// Este é o Layout Raiz (o "gerente geral")
export default function RootLayout() {
  return (
   <MenuProvider>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </MenuProvider>
  );
}