

import { createNativeStackNavigator } from '@react-navigation/native-stack'; // o import do layout
import Login from '../(auth)/Login';
import Cadastro from '../(auth)/Cadastro';
import Mapa from '../(tabs)/Mapa';
import Ocorrencia from '../(auth)/Ocorrencia'
import StatusScreen from '../(tabs)/StatusScreen'
import { createStackNavigator } from '@react-navigation/stack';
import { useRouter } from 'expo-router'; // em todas as telas

const Stack = createStackNavigator();

// Este layout gerencia a navegação DENTRO do fluxo de autenticação.
export default function AuthLayout() {
  return (
    <Stack initialRouteName="(auth)/Login" screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)/Login" />
      <Stack.Screen name="(auth)/Cadastro" />
      <Stack.Screen name="(tabs)/Mapa" />
      <Stack.Screen name="(auth)/Ocorrencia" />
      <Stack.Screen name="(tabs)/StatusScreen" />
    </Stack>
  );
}
