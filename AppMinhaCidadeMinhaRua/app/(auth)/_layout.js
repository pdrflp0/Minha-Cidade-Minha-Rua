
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
    <Stack.Navigator initialRouteName="Cadastro" screenOptions={{ headerShown: false }}>
      {/* A tela de login não precisa de um título de cabeçalho visível */}
      {/* <Stack.Screen name="login" options={{ headerShown: false }} /> */}
      <Stack.Screen name="Cadastro" component={Cadastro} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="Mapa"  component={Mapa}/>
      <Stack.Screen name="Ocorrencia" component={Ocorrencia}/>
      <Stack.Screen name="StatusScreen" component={StatusScreen} />
    </Stack.Navigator>
  );
}