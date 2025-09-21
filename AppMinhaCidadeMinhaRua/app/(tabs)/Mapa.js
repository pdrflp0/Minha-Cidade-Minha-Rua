import React from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native'; 
import { Feather } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { BlurView } from 'expo-blur'; // 1. Importe o BlurView
import styles from '../Styles';

const TelaMapa = () => {
  const router = useRouter(); 

  return (
    <SafeAreaView style={styles.mapContainer}>
      <Stack.Screen
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: '',
          headerRight: () => (
            <View style={styles.headerContainer}>
              {/* 2. Envolva o botão no BlurView */}
              <BlurView style={styles.blurContainer} intensity={95} tint="light">
                <TouchableOpacity 
                  style={styles.headerButton}
                  onPress={() => router.push('/(auth)/Cadastro')} 
                >
                  <Feather name="plus" size={28} color="#000" />
                </TouchableOpacity>
              </BlurView>
              
              {/* 2. Envolva o segundo botão também */}
              <BlurView style={styles.blurContainer} intensity={95} tint="light">
                <TouchableOpacity style={styles.headerButton}>
                  <Feather name="sliders" size={24} color="#000" />
                </TouchableOpacity>
              </BlurView>
            </View>
          ),
        }}
      />
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>O mapa será exibido aqui</Text>
      </View>
    </SafeAreaView>
  );
};

export default TelaMapa;