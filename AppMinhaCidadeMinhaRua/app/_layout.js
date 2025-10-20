import { Stack } from 'expo-router';
import { MenuProvider } from 'react-native-popup-menu';

export default function RootLayout() {
  return (
    <MenuProvider>
      <Stack>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="(telasAuxDeAjustes)" options={{ headerShown: false }} />

        
        {/* AQUI ESTÁ A MUDANÇA: Agora configuramos a Ocorrencia aqui */}
        <Stack.Screen
          name="Ocorrencia" // Apenas o nome do arquivo
          options={{
            headerShown: false,
            presentation: 'modal',
          }}
        />
      </Stack>
    </MenuProvider>
  );
}