import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StatusBar, 
  Modal, // Importamos Modal para o filtro expansível
  StyleSheet // Importamos StyleSheet para o estilo do modal
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { BlurView } from 'expo-blur';
import { WebView } from 'react-native-webview';
import styles from '../StylesMapa'; // Usaremos a versão corrigida abaixo

const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=-38.6436%2C-3.8055%2C-38.4095%2C-3.6574&layer=mapnik`;

export default function MapaScreen() {
  const router = useRouter();
  const [isFilterModalVisible, setFilterModalVisible] = useState(false); // Estado para controlar o modal de filtro
  const [selectedFilter, setSelectedFilter] = useState('todos'); // Estado para o filtro selecionado

  // --- Funções para o Modal de Filtro ---
  const handleSelectFilter = (filter) => {
    setSelectedFilter(filter);
    setFilterModalVisible(false); // Fecha o modal após selecionar
    console.log("Filtro selecionado:", filter);
    // Aqui você integraria a lógica de filtragem do mapa real
  };
  // ------------------------------------

  return (
    // Mantemos o estilo do placeholder para o fundo
    <SafeAreaView style={styles.container }>
      <StatusBar barStyle="dark-content"/>

      {/* MUDANÇA 3: O placeholder foi substituído pelo WebView */}
      <WebView
        originWhitelist={['*']}
        source={{ uri: mapUrl }}
        style={styles.webview}
      />

      {/* Botão de Adicionar Ocorrência (Direita, agora do mesmo tamanho do filtro) */}
      <BlurView style={styles.addButtonContainer} intensity={100} tint="light">
        <TouchableOpacity 
          style={styles.touchableButton}
          onPress={() => router.push('/(auth)/Ocorrencia')}
        >
          <Ionicons name="add" size={40} color="#333" />
        </TouchableOpacity>
      </BlurView>

      {/* Botão de Filtros (Esquerda, para abrir o Modal) */}
      <BlurView style={styles.filterButtonContainer} intensity={100} tint="light">
        <TouchableOpacity
          style={styles.touchableButton}
          onPress={() => setFilterModalVisible(true)} // Abre o modal
        >
          <Ionicons name="options-outline" size={28} color="#333" />
        </TouchableOpacity>
      </BlurView>

      {/* Modal de Filtros (Expansível) */}
      <Modal
        animationType="fade" // Animação de entrada do modal
        transparent={true}    // Fundo transparente para o blur do fundo
        visible={isFilterModalVisible}
        onRequestClose={() => setFilterModalVisible(false)} // Fecha o modal ao pressionar voltar no Android
      >
        <BlurView style={modalStyles.centeredView} intensity={60} tint="dark">
          <View style={modalStyles.modalView}>
            <Text style={modalStyles.modalTitle}>Filtrar Ocorrências</Text>

            <TouchableOpacity
              style={modalStyles.filterOption}
              onPress={() => handleSelectFilter('todos')}
            >
              <Text style={[modalStyles.filterText, selectedFilter === 'todos' && modalStyles.filterTextActive]}>Todos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={modalStyles.filterOption}
              onPress={() => handleSelectFilter('buracos')}
            >
              <Text style={[modalStyles.filterText, selectedFilter === 'buracos' && modalStyles.filterTextActive]}>Buracos</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={modalStyles.filterOption}
              onPress={() => handleSelectFilter('iluminacao')}
            >
              <Text style={[modalStyles.filterText, selectedFilter === 'iluminacao' && modalStyles.filterTextActive]}>Problemas de Iluminação</Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={modalStyles.filterOption}
              onPress={() => handleSelectFilter('lixo')}
            >
              <Text style={[modalStyles.filterText, selectedFilter === 'lixo' && modalStyles.filterTextActive]}>Acúmulo de Lixo</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[modalStyles.closeButton, {marginTop: 20}]} 
              onPress={() => setFilterModalVisible(false)}
            >
              <Text style={modalStyles.closeButtonText}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </BlurView>
      </Modal>
    </SafeAreaView>
  );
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