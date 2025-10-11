import { Stack } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient'; // Importar LinearGradient
import { getHeaderTitle } from '@react-navigation/elements'; // Para obter o título da rota

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Esconde o cabeçalho em TODOS os ecrãs de (auth)
      }}
    />
  );
}