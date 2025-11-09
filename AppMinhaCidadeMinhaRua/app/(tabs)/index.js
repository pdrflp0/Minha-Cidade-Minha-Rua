import React, { useState } from 'react';
import { Platform, View, Text, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';
import { WebView } from 'react-native-webview';
import styles from '../StylesMapa';
import { GlassView } from 'expo-glass-effect';
import { Menu, MenuOptions, MenuOption, MenuTrigger } from 'react-native-popup-menu';
import { BlurView } from 'expo-blur';

const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=-38.6436%2C-3.8055%2C-38.4095%2C-3.6574&layer=mapnik`;

export default function MapaScreen() {
  const router = useRouter();
  const filterOptions = ['Todos', 'Buracos', 'Problemas de Iluminação', 'Acúmulo de Lixo'];
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]);

  // DECLARAÇÃO DO ESTADO showBlur para controle da renderização do BlurView
  const [showBlur, setShowBlur] = useState(true);

  const handleSelectFilter = (filter) => {
    setSelectedFilter(filter);
    console.log("Filtro selecionado em Fortaleza:", filter);
  };

  if (Platform.OS === 'ios') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
        <WebView originWhitelist={['*']} source={{ uri: mapUrl }} style={StyleSheet.absoluteFillObject} />
        <GradientStatusBar />

        <SafeAreaView style={styles.overlayContainer} pointerEvents="box-none">
          <GlassView style={styles.addButtonContainer} glassEffectStyle="clear" isInteractive>
            <TouchableOpacity style={styles.touchableButton} onPress={() => router.push('/Ocorrencia')}>
              <Ionicons name="add" size={40} color="#48B67F" />
            </TouchableOpacity>
          </GlassView>

          <Menu style={styles.filterButtonContainer}>
            <MenuTrigger>
              <GlassView style={styles.buttonVisuals} glassEffectStyle="clear" isInteractive>
                <View style={styles.touchableButton}>
                  <Ionicons name="options-outline" size={28} color="#48B67F" />
                </View>
              </GlassView>
            </MenuTrigger>

            <MenuOptions customStyles={{ optionsContainer: menuStyles.optionsContainer }}>
              {filterOptions.map((option, index) => (
                <MenuOption key={index} onSelect={() => handleSelectFilter(option)} style={menuStyles.menuOption}>
                  <Text style={menuStyles.menuText}>{option}</Text>
                  {selectedFilter === option && <Ionicons name="checkmark" style={menuStyles.menuIcon} />}
                </MenuOption>
              ))}
            </MenuOptions>
          </Menu>
        </SafeAreaView>
      </View>
    );
  }

  if (Platform.OS === 'android') {
    return (
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
        <WebView originWhitelist={['*']} source={{ uri: mapUrl }} style={StyleSheet.absoluteFillObject} />
        <GradientStatusBar />

        <SafeAreaView style={styles.overlayContainer} pointerEvents="box-none">
          {/* Renderizar BlurView condicionalmente conforme showBlur */}
          {showBlur && (
            <BlurView
              intensity={60}
              tint="light"
              style={styles.blurContainer}
              experimentalBlurMethod="dimezisBlurView"
              blurReductionFactor={4}
            >
              <TouchableOpacity style={styles.touchableButton} onPress={() => router.push('/Ocorrencia')}>
                <Ionicons name="add" size={40} color="#48B67F" />
              </TouchableOpacity>
            </BlurView>
          )}

          <Menu style={styles.blurContainerFilter}>
            <MenuTrigger>
              {showBlur ? (
                <BlurView
                  intensity={60}
                  tint="light"
                  style={styles.touchableButton}
                  experimentalBlurMethod="dimezisBlurView"
                  blurReductionFactor={4}
                >
                  <View style={styles.touchableButton}>
                    <Ionicons name="options-outline" size={28} color="#48B67F" />
                  </View>
                </BlurView>
              ) : (
                <View style={styles.touchableButton}>
                  <Ionicons name="options-outline" size={28} color="#48B67F" />
                </View>
              )}
            </MenuTrigger>

            <MenuOptions customStyles={{ optionsContainer: menuStyles.optionsContainer }}>
              {filterOptions.map((option, index) => (
                <MenuOption key={index} onSelect={() => handleSelectFilter(option)} style={menuStyles.menuOption}>
                  <Text style={menuStyles.menuText}>{option}</Text>
                  {selectedFilter === option && <Ionicons name="checkmark" style={menuStyles.menuIcon} />}
                </MenuOption>
              ))}
            </MenuOptions>
          </Menu>
        </SafeAreaView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Plataforma não suportada.</Text>
    </View>
  );
}

const menuStyles = StyleSheet.create({
  optionsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 5,
    width: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  menuOption: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  menuText: {
    fontSize: 16,
    color: '#000',
  },
  menuIcon: {
    fontSize: 20,
    color: '#48B67F',
  },
});
