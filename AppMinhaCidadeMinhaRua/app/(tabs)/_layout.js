import { NativeTabs } from 'expo-router/unstable-native-tabs';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();


  return (
    <NativeTabs>
      <NativeTabs.Trigger name='Mapa'>
        <label>Inicio</label>
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
