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
      <NativeTabs.Trigger name='index'  >
        <Label>Inicio</Label>
        <Icon sf = "house.fill" drawable='home' /> 
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='StatusScreen'  >
        <Label>Status</Label>
        <Icon sf = "list.bullet.clipboard.fill" drawable='fact_check' /> 
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name='Ajustes'  >
        <Label>Ajustes</Label>
        <Icon sf = "gear" drawable='settings' /> 
      </NativeTabs.Trigger>
      
      
    </NativeTabs>
  );
}