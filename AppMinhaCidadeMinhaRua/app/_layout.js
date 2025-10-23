import { Stack } from 'expo-router';
import { MenuProvider } from 'react-native-popup-menu';
import { AuthProvider } from './(auth)/Authcontext';

function RootLayoutNav() {
    const { user, loading } = useAuth();
    const segments = useSegments();
    const router = useRouter();

    useEffect(() => {
        if (loading) return; // Não faça nada enquanto verifica o auth

        const inAuthGroup = segments[0] === '(auth)';
        const inTabsGroup = segments[0] === '(tabs)';

        if (!user && !inAuthGroup) {
            // Se não está logado E não está na área de auth, manda pro login
            router.replace('/(auth)/Login');
        } else if (user && !inTabsGroup) {
            // Se está logado E não está na área principal, manda pra lá
            router.replace('/(tabs)');
        }

    }, [user, loading, segments, router]);

     // Se estiver carregando, pode mostrar um Splash Screen ou null
     if (loading) {
         return null; // Ou um componente de loading
     }

    return (
        <Stack>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="Ocorrencia" options={{ headerShown: false, presentation: 'modal' }}/>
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