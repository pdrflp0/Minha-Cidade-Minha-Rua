import { Stack, useRouter, useSegments } from 'expo-router';
import { MenuProvider } from 'react-native-popup-menu';
import { AuthProvider, useAuth } from './(auth)/Authcontext';
import React, { useEffect } from 'react';

function RootLayoutNav() {
    const { user, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) return;
        const inAuthGroup = segments[0] === '(auth)';
        if (!user && !inAuthGroup) {
            router.replace('/(auth)/Login');
        } else if (user && inAuthGroup) {
            router.replace('/(tabs)');
        }
    }, [user, loading, segments, router]); // mantenha segments e router AQUI por segurança

    if (loading) return null;

    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="Ocorrencia" options={{ presentation: 'modal' }} />
            <Stack.Screen name="Acessibilidade"options={{ headerShown: true }} />
            <Stack.Screen name="TermosDeUso" options={{ headerShown: true }}/>
            <Stack.Screen name="Ajuda" options={{ headerShown: true }}/>
            <Stack.Screen name="AjustesConta" options={{ headerShown: true }}/>
        </Stack>
    );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <MenuProvider>
        <RootLayoutNav />
      </MenuProvider>
    </AuthProvider>
  );
}
