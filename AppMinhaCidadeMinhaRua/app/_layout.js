import { Stack } from 'expo-router';

// Este é o Layout Raiz (o "gerente geral")
export default function RootLayout() {
  return (
    <Stack>
      {/* Define que o grupo (auth) faz parte da navegação principal */}
      <Stack.Screen 
        name="(auth)" 
        options={{ headerShown: false }} 
      />
      
      {/* Define que o grupo (tabs) também faz parte da navegação principal */}
      <Stack.Screen 
        name="(tabs)" 
        options={{ headerShown: false }} 
      />
    </Stack>
  );
}