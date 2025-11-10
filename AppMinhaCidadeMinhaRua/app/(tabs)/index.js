import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  StyleSheet, // Importamos StyleSheet para o estilo do modal
  Platform
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

import { WebView } from 'react-native-webview';
import styles from '../StylesMapa'; // Usaremos a versão corrigida abaixo
import { GlassView } from 'expo-glass-effect';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';
import { BlurView } from 'expo-blur';

const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=-38.6436%2C-3.8055%2C-38.4095%2C-3.6574&layer=mapnik`;

export default function MapaScreen() {
  const router = useRouter();
// 2. LÓGICA DO MENU
  const filterOptions = ['Todos', 'Buracos', 'Problemas de Iluminação', 'Acúmulo de Lixo'];
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]); // Define 'Todos' como padrão

const handleSelectFilter = (filter) => {
    setSelectedFilter(filter);
    console.log("Filtro selecionado em Fortaleza:", filter);
    // Aqui você integraria a lógica de filtragem do mapa real
  };
  // ------------------------------------
if(Platform.OS === 'ios'){
  return (
    // Mantemos o estilo do placeholder para o fundo
    <View style={styles.container }>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent"/>

      {/* MUDANÇA 3: O placeholder foi substituído pelo WebView */}
      <WebView
        originWhitelist={['*']}
        source={{ uri: mapUrl }}
        style={StyleSheet.absoluteFillObject}
      />
      <GradientStatusBar />


    <SafeAreaView style={styles.overlayContainer} pointerEvents="box-none">
      {/* 3. BOTÃO DE ADICIONAR COM GLASSVIEW */}
      <GlassView style={styles.addButtonContainer} glassEffectStyle="clear" isInteractive>
        <TouchableOpacity 
          style={styles.touchableButton}
          onPress={() => router.push('/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#48B67F" />
        </TouchableOpacity>
      </GlassView>



      {/* 4. MENU DE FILTRO SUBSTITUINDO O BOTÃO E O MODAL */}
      <Menu style={styles.filterButtonContainer}>
        <MenuTrigger>
          {/* O gatilho do menu é o próprio botão de vidro */}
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
              {selectedFilter === option && (
                <Ionicons name="checkmark" style={menuStyles.menuIcon} />
              )}
            </MenuOption>
          ))}
        </MenuOptions>
      </Menu>
      </SafeAreaView>
    </View>
  );
}
if (Platform.OS === 'android'){
  return(
  <View style={styles.container }>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent"/>

      <WebView
        originWhitelist={['*']}
        source={{ uri: mapUrl }}
        style={StyleSheet.absoluteFillObject}
      />
      <GradientStatusBar />

    <SafeAreaView style={styles.overlayContainer} pointerEvents="box-none">
      {/* --- MUDANÇA 2: Botão de Adicionar agora é um View... --- */}
      <View style={styles.addButtonContainer}>
        {/* ...que contém o BlurView... */}
        <BlurView style={localStyles.blurBackground} intensity={70} tint="light" />
        {/* ...e o TouchableOpacity */}
        <TouchableOpacity 
          style={styles.touchableButton}
          onPress={() => router.push('/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#48B67F" />
        </TouchableOpacity>
      </View>

      {/* --- MUDANÇA 3: Botão de Filtro --- */}
      <Menu style={styles.filterButtonContainer}>
        <MenuTrigger>
          {/* O gatilho do menu é um View... */}
          <View style={styles.buttonVisuals}>
            {/* ...que contém o BlurView... */}
            <BlurView style={localStyles.blurBackground} intensity={70} tint="light" />
            {/* ...e o ícone */}
            <View style={styles.touchableButton}>
              <Ionicons name="options-outline" size={28} color="#48B67F" />
            </View>
          </View>
        </MenuTrigger>

        <MenuOptions customStyles={{ optionsContainer: menuStyles.optionsContainer }}>
          {filterOptions.map((option, index) => (
            <MenuOption key={index} onSelect={() => handleSelectFilter(option)} style={menuStyles.menuOption}>
              <Text style={menuStyles.menuText}>{option}</Text>
              {selectedFilter === option && (
                <Ionicons name="checkmark" style={menuStyles.menuIcon} />
              )}
            </MenuOption>
          ))}
        </MenuOptions>
      </Menu>
      </SafeAreaView>
    </View>
  );
}
}

// Estilos específicos para o Modal de Filtros
const modalStyles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    // backgroundColor: 'rgba(0,0,0,0.5)', // Cor de fundo para o modal, mas BlurView é melhor
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '80%', // Largura do modal
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  filterOption: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    width: '100%',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  filterText: {
    fontSize: 16,
    color: '#555',
  },
  filterTextActive: {
    fontWeight: 'bold',
    color: '#007AFF', // Cor azul para o filtro ativo
  },
  closeButton: {
    backgroundColor: '#F1F1F1',
    borderRadius: 10,
    padding: 10,
    elevation: 2,
  },
  closeButtonText: {
    color: '#333',
    fontWeight: 'bold',
    textAlign: 'center',
  },
});

const menuStyles = StyleSheet.create({
  optionsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 5,
    width: 250, // Largura do menu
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
    color: '#48B67F', // Sua cor verde padrão
  },
});

// --- MUDANÇA 4: Adicionar estilo local para o blur ---
const localStyles = StyleSheet.create({
    blurBackground: {
        ...StyleSheet.absoluteFillObject,
        // Os estilos em StylesMapa.js já cuidam do borderRadius e overflow
    }
});