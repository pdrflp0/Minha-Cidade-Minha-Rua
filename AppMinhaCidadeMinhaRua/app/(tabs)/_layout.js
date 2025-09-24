import { NativeTabs , Label, Icon} from 'expo-router/unstable-native-tabs';
import 'react-native-reanimated';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <NativeTabs 
      tintColor = '#48B67F'
      screenOptions={{
        headerShown: false, 
      }}
    >
      <NativeTabs.Trigger name='Mapa'  >
        <Label>Inicio</Label>
        <Icon sf = "house.fill" drawable='house' /> //colocar icone do andoid
      </NativeTabs.Trigger>
      
    </NativeTabs>
  );
}