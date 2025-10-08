// 1. IMPORTAÇÕES - Adicionamos Modal e FlatList
import {
  StyleSheet,
  View,
  Alert,
  Text,
<<<<<<< Updated upstream
  TextField,
  VStack,
  HStack,
  Picker,
} from '@expo/ui/swift-ui';
import { useRouter } from 'expo-router'; // em todas as telas
import { glassEffect, padding, foregroundStyle, background, cornerRadius, shadow, frame, fixedSize } from '@expo/ui/swift-ui/modifiers';


export default function TelaOcorrencia() {
<<<<<<< HEAD
=======
  TextInput,
  TouchableOpacity,
  ScrollView,
  Modal,      // <-- Para a janela de seleção
  FlatList,   // <-- Para renderizar a lista de opções
} from 'react-native';
import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

// NOVO: Componente para o nosso Picker customizado
const CustomPicker = ({ label, options, selectedValue, onValueChange }) => {
  const [modalVisible, setModalVisible] = useState(false);

  const renderOption = ({ item }) => (
    <TouchableOpacity
      style={styles.optionButton}
      onPress={() => {
        onValueChange(item);
        setModalVisible(false);
      }}
    >
      <Text style={[styles.optionText, selectedValue === item && styles.selectedOptionText]}>
        {item}
      </Text>
      {selectedValue === item && <Ionicons name="checkmark-circle" size={24} color="#48B67F" />}
    </TouchableOpacity>
  );

  return (
    <>
      <TouchableOpacity style={styles.pickerButton} onPress={() => setModalVisible(true)}>
        <Text style={[styles.pickerText, !selectedValue && styles.placeholderText]}>
          {selectedValue || label}
        </Text>
        <Ionicons name="chevron-down" size={20} color="#888" />
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPressOut={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <FlatList
              data={options}
              renderItem={renderOption}
              keyExtractor={(item) => item}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};


export default function TelaOcorrencia() {
  const router = useRouter();

>>>>>>> Stashed changes
=======
    const router = useRouter();
>>>>>>> main
  const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');
  
  const [tipoOcorrencia, setTipoOcorrencia] = useState(null); // Inicia como null
  const [tempoOcorrencia, setTempoOcorrencia] = useState(null); // Inicia como null

  const ocorrenciaOptions = ['Buraco na rua', 'Poste queimado', 'Árvore caída', 'Lixo acumulado'];
  const ocorrenciaTempo = ['Menos de 30 dias', 'Entre 30 e 90 dias', 'Mais de 90 dias'];

  const handleSalvar = () => {
    Alert.alert("Ocorrência Salva!", "A sua ocorrência foi registada com sucesso.");
    router.push('/(tabs)/StatusScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.push('/(tabs)/Mapa')} style={styles.backButton}>
          <Ionicons name="close" size={28} color="#555" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Nova Ocorrência</Text>
      </View>

<<<<<<< Updated upstream
      {/* --- BOTÃO DE VOLTAR --- */}
      <Host style={styles.botaoVoltar}>
        <HStack spacing={15} alignment="center">
          <Button 
          systemImage='xmark'
          modifiers={[
            padding({ all: 10 }),
            glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'circle' } }),
          ]}
          onPress={() => router.push('/(tabs)/Mapa')} tela ocorrencia botao voltar
        />

        <Text size={17} weight="semibold">
          Nova Ocorrência
        </Text>
        </HStack>
=======
      <ScrollView contentContainerStyle={styles.content}>
>>>>>>> Stashed changes
        
        <TextInput
          style={styles.input}
          placeholder="Endereço da ocorrência..."
          value={endereco}
          onChangeText={setEndereco}
        />

        {/* MUDANÇA: Usando o nosso novo CustomPicker */}
        <CustomPicker
          label="Tipo de ocorrência..."
          options={ocorrenciaOptions}
          selectedValue={tipoOcorrencia}
          onValueChange={setTipoOcorrencia}
        />

        {/* MUDANÇA: Usando o nosso novo CustomPicker */}
        <CustomPicker
          label="Tempo da ocorrência..."
          options={ocorrenciaTempo}
          selectedValue={tempoOcorrencia}
          onValueChange={setTempoOcorrencia}
        />

        <TouchableOpacity style={styles.photoButton} onPress={() => Alert.alert("Câmera", "Você clicou para adicionar uma foto!")}>
          <Ionicons name="camera" size={32} color="#48B67F" />
          <Text style={styles.photoButtonText}>Adicionar foto</Text>
        </TouchableOpacity>

        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Descrição da Ocorrência..."
          value={descricao}
          onChangeText={setDescricao}
          multiline={true}
          textAlignVertical="top"
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSalvar}>
          <Text style={styles.saveButtonText}>Salvar</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
  
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EAEAEA',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginLeft: 15,
    color: '#333',
  },
  content: {
    padding: 20,
    alignItems: 'center',
    gap: 20,
  },
  input: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#EFEFEF',
  },
  pickerButton: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pickerText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#888',
  },
  photoButton: {
    width: '100%',
    height: 200,
    backgroundColor: 'white',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  photoButtonText: {
    fontSize: 16,
    color: '#48B67F',
  },
  textArea: {
    height: 140,
  },
  saveButton: {
    width: '100%',
    backgroundColor: '#48B67F',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  // --- Estilos para o Modal do Picker ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Fundo escurecido
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 14,
    padding: 10,
    width: '80%',
    maxHeight: '50%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  optionButton: {
    paddingVertical: 15,
    paddingHorizontal: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  selectedOptionText: {
    fontWeight: 'bold',
    color: '#48B67F',
  },
});

