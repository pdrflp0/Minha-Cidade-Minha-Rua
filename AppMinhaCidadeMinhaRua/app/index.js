

import { Redirect } from 'expo-router';

// Este componente não renderiza nada visível.
// A sua única função é ser o ponto de entrada do app e redirecionar
// imediatamente o utilizador para o ecrã de login. É a forma correta
// de configurar um fluxo de autenticação no Expo Router.
export default function StartPage() {
  // A propriedade 'href' deve corresponder ao nome do teu ficheiro de login.
  // Se o teu ficheiro for 'Login.js', a rota é '/Login'.
  return <Redirect href="/esqueceuSenha" />;
}