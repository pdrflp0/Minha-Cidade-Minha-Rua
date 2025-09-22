import React from 'react';
import { View, TouchableOpacity, Text, StatusBar } from 'react-native'; 
import { SafeAreaView } from 'react-native-safe-area-context'; 
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import styles from '../Styles';

// 
const MapaScreen = () => {
  return (
    <SafeAreaView style={styles.mapContainer}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapText}>O mapa será exibido aqui</Text>
      </View>
      
      <BlurView style={[styles.floatingButton, styles.filterButton]} intensity={90} tint="light">
        <TouchableOpacity>
          <Ionicons name="options-outline" size={28} color="#333" />
        </TouchableOpacity>
      </BlurView>
      
      <BlurView style={[styles.floatingButton, styles.addButton]} intensity={100} tint="light">
        <TouchableOpacity>
          <Ionicons name="add" size={40} color="#333" />
        </TouchableOpacity>
      </BlurView>
    </SafeAreaView>
  );
};

export default MapaScreen;