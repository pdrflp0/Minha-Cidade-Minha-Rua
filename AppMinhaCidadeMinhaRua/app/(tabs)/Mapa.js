import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import styles from '../StylesMapa';

export default function MapaScreen() {
  const router = useRouter();

  return (
    
    // O estilo do placeholder foi movido para o SafeAreaView
    <SafeAreaView style={styles.mapPlaceholder}>
      <StatusBar barStyle="dark-content" />
      
      {/* Note que o <Stack.Screen> não está mais aqui, ele vive no _layout.js */}

      <Ionicons name="map-outline" size={80} color="rgba(0,0,0,0.2)" />
      <Text style={styles.placeholderText}>Mapa será carregado aqui</Text>
      <Text style={styles.placeholderSubtext}>Fortaleza, CE</Text>

      <BlurView style={styles.addButtonContainer} intensity={100} tint="light">
        <TouchableOpacity 
          style={styles.touchableButton}
          onPress={() => router.push('/(auth)/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#333" />
        </TouchableOpacity>
      </BlurView>
    </SafeAreaView>
  );
}