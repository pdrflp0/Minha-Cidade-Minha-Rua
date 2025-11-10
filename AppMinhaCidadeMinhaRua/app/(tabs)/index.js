import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  StyleSheet,
  Platform // Precisamos disso para o provedor do mapa
} from 'react-native';
import { GlassView } from 'expo-glass-effect';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';
import styles from '../StylesMapa'; // Este é o próximo arquivo que vamos atualizar
// MUDANÇA 1: Corrigindo as importações. 'expo-blur' é o correto.
import { BlurView } from 'expo-blur';
// MUDANÇA 2: Importando o Mapa Nativo e os Marcadores
// import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import { ExpoMapView as MapView } from 'expo-maps';
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
} from 'react-native-popup-menu';


const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=-38.6436%2C-3.8055%2C-38.4095%2C-3.6574&layer=mapnik`;
// } from 'react-native-popup-menu'; // Sua lógica de menu está ótima

export default function MapaScreen() {
  const router = useRouter();
  
  // --- Sua Lógica de Filtro (Mantida) ---
  const filterOptions = ['Todos', 'Buracos', 'Problemas de Iluminação', 'Acúmulo de Lixo'];
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]);

  const handleSelectFilter = (filter) => {
    setSelectedFilter(filter);
    console.log("Filtro selecionado em Fortaleza:", filter);
    // Lógica futura: setMarkers(markersOriginais.filter(...))
  };
  // ------------------------------------

  // MUDANÇA 3: Posição inicial do mapa (Região de Fortaleza)
  const [region, setRegion] = useState({
    latitude: -3.731862,
    longitude: -38.526669,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  // MUDANÇA 4: Estado para os SINALIZADORES (marcadores)
  const [markers, setMarkers] = useState([
    { id: 1, latlng: { latitude: -3.7427, longitude: -38.5113 }, title: 'Buraco na via' },
    { id: 2, latlng: { latitude: -3.7310, longitude: -38.5210 }, title: 'Lixo acumulado' },
    { id: 3, latlng: { latitude: -3.7250, longitude: -38.5010 }, title: 'Poste sem luz' }
  ]);
if (Platform.OS === 'ios'){
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <GradientStatusBar />

      {/* MUDANÇA 5: O MapView substitui o WebView/Placeholder */}
       <MapView
        style={StyleSheet.absoluteFillObject}
        initialRegion={{
          latitude: -3.731862,
          longitude: -38.526669,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        markers={markers}
      />

      <SafeAreaView style={styles.overlayContainer} pointerEvents="box-none">
        
        {/* MUDANÇA 6: Substituído GlassView por BlurView */}
        <GlassView style={styles.addButtonContainer} glassEffectStyle="clear" isInteractive>
        <TouchableOpacity 
          style={styles.touchableButton}
          onPress={() => router.push('/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#48B67F" />
        </TouchableOpacity>
      </GlassView>

        {/* MUDANÇA 7: Substituído GlassView por BlurView */}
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

// Estilos para o Menu (Mantidos)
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

// --- MUDANÇA 4: Adicionar estilo local para o blur ---
const localStyles = StyleSheet.create({
    blurBackground: {
        ...StyleSheet.absoluteFillObject,
        // Os estilos em StylesMapa.js já cuidam do borderRadius e overflow
    }
});