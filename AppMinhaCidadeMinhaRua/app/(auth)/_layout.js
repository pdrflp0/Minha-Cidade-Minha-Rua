import { Stack } from 'expo-router';




// Este layout gerencia a navegação DENTRO do fluxo de autenticação.
export default function AuthLayout() {
  return (
    <Stack>
      {/* A tela de login não precisa de um título de cabeçalho visível */}
      {/* <Stack.Screen name="login" options={{ headerShown: false }} /> */}
      <Stack.Screen name="Cadastro" options ={ {headerShown: false }} />
      <Stack.Screen name="Ocorrencia" options ={ {headerShown: false }} />
      <Stack.Screen name="Login" options ={ {headerShown: false }} />
    </Stack>
  );
}