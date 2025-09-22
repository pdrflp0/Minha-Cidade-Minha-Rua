import { NativeTabs } from 'expo-router/unstable-native-tabs';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <NativeTabs
      screenOptions={{
        headerShown: false, 
      }}
    >
      <NativeTabs.Screen
        name="Mapa"
        options={{
          title: 'Início', 
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <NativeTabs.Screen
        name="Ocorrencia"
        options={{
          title: 'Status',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text" size={size} color={color} />
          ),
        }}
      />
      <NativeTabs.Screen
        name="Ajustes"
        options={{
          title: 'Ajustes',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </NativeTabs>
  );
}