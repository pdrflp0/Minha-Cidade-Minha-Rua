import React from 'react';
import { View, StyleSheet } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function GradientStatusBar() {
  // Este hook nos dá a altura exata da área da barra de status em qualquer iPhone
  const insets = useSafeAreaInsets();

  return (
    // O container principal usa a altura da status bar e se posiciona no topo
    <View style={[styles.container, { height: insets.top }]}>
      {/* O BlurView fica no fundo, desfocando o mapa que está atrás */}
      <BlurView
        intensity={5}
        tint="extraLight"
        style={StyleSheet.absoluteFill}
      />
      {/* O LinearGradient fica por cima do blur, criando o efeito de fade para transparente */}
      {/* <LinearGradient
        colors={['rgba(242, 242, 247, 1)', 'rgba(242, 242, 247, 0)']} // Do cinza claro do iOS para transparente
        style={StyleSheet.absoluteFill}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100, // Garante que fique por cima de tudo
  },
});