import { Stack } from "expo-router";
import Login from "../(auth)/Login";
import Cadastro from "../(auth)/Cadastro";
import Mapa from "../(tabs)/Mapa";
import Ocorrencia from "../(auth)/Ocorrencia";
import StatusScreen from "../(tabs)/StatusScreen";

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
