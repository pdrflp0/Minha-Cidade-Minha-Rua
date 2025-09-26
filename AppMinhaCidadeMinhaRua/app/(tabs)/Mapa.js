import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import styles from '../StylesMapa';

export default function MapaScreen() {
  const router = useRouter();
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <SafeAreaView style={styles.mapPlaceholder}>
      <StatusBar barStyle="dark-content" />

      <Ionicons name="map-outline" size={80} color="rgba(0,0,0,0.2)" />
      <Text style={styles.placeholderText}>Mapa será carregado aqui</Text>
      <Text style={styles.placeholderSubtext}>Fortaleza, CE</Text>

      {/* Botão de adicionar ocorrência */}
      <BlurView style={styles.addButtonContainer} intensity={100} tint="light">
        <TouchableOpacity
          style={styles.touchableButton}
          onPress={() => router.push('/(auth)/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#333" />
        </TouchableOpacity>
      </BlurView>

      {/* Botão de filtros */}
      <BlurView style={styles.filterButtonContainer} intensity={100} tint="light">
        <TouchableOpacity
          style={styles.touchableButton}
          onPress={() => {
            // Aqui você pode abrir um Picker ou Modal com opções de filtro
            console.log("Abrir filtros");
          }}
        >
          <Ionicons name="filter-outline" size={28} color="#333" />
        </TouchableOpacity>
      </BlurView>
    </SafeAreaView>
  );
}
