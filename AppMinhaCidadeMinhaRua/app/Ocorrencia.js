import { StyleSheet, Platform, Alert, View, TextInput, TouchableOpacity,KeyboardAvoidingView,ScrollView, Text,Keyboard,TouchableWithoutFeedback, Image } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import React, { useState } from 'react';
import { GlassContainer, GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router';
import { db ,storage} from './firebaseConfig'; // Atualize o caminho se moveu o arquivo
import { BlurView } from 'expo-blur';

import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from "firebase/firestore";
import NetInfo from '@react-native-community/netinfo';
import { queueOperation } from './(offline)/OflineSync';



// Imports do Menu
import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';

export default function TelaOcorrencia() {
  const router = useRouter();

  const [imageUri, setImageUri] = useState(null); // Guarda o caminho local da foto tirada
  const [isUploading, setIsUploading] = useState(false); // Para feedback ao usuário

  // Estados e Constantes (sem alteração)
  const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');
  const ocorrenciaOptions = ['Tipo de ocorrência...', 'Buraco na rua', 'Poste queimado', 'Árvore caída', 'Lixo acumulado'];
  const ocorrenciaTempo = ['Tempo da ocorrência...', 'Menos de 30 dias', 'Entre 30 e 90 dias', 'Mais de 90 dias'];
  const [selectedTipo, setSelectedTipo] = useState(ocorrenciaOptions[0]);
  const [selectedTempo, setSelectedTempo] = useState(ocorrenciaTempo[0]);

// 3. FUNÇÃO PARA ABRIR A CÂMERA
  const handleChoosePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (permissionResult.granted === false) {
      Alert.alert("Permissão Negada!", "Você precisa permitir o acesso à câmera para tirar fotos.");
      return;
    }

    const pickerResult = await ImagePicker.launchCameraAsync({
      allowsEditing: true, // Permite cortar a foto
      quality: 0.5, // Comprime a imagem para uploads mais rápidos
    });

    if (!pickerResult.canceled) {
      setImageUri(pickerResult.assets[0].uri);
    }
  };

  // 4. FUNÇÃO PARA FAZER O UPLOAD DA IMAGEM
  const uploadImageAsync = async (uri) => {
    const blob = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.onload = function () {
        resolve(xhr.response);
      };
      xhr.onerror = function (e) {
        reject(new TypeError("Network request failed"));
      };
      xhr.responseType = "blob";
      xhr.open("GET", uri, true);
      xhr.send(null);
    });

    const fileName = `ocorrencia_${Date.now()}.jpg`;
    const storageRef = ref(storage, `images/${fileName}`);
    await uploadBytes(storageRef, blob);
    blob.close(); // Liberar memória

    return await getDownloadURL(storageRef);
  };

  // 5. FUNÇÃO DE SALVAR ATUALIZADA
  const salvarOcorrencia = async () => {
    if (isUploading) return;

    // Validação dos campos
    if (!endereco.trim() || !descricao.trim() || selectedTipo === ocorrenciaOptions[0] || selectedTempo === ocorrenciaTempo[0]) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setIsUploading(true); // Inicia o estado de "carregando"

    try {
      let imageUrl = null; // Começa como nulo por padrão

      if (imageUri) {
        // A lógica de upload só roda se 'imageUri' existir
        imageUrl = await uploadImageAsync(imageUri);
      }

      const novaOcorrencia = {
        endereco,
        descricao,
        tipo: selectedTipo,
        tempo: selectedTempo,
        imageUrl: imageUrl, // Salva o link da imagem no Firestore
        dataEnvio: new Date().toISOString(),
        status: "Aberto",
      };

      // --- A MÁGICA DA VERSÃO 9 ACONTECE AQUI ---
      // Pega a referência para a coleção 'ocorrencias'
      const ocorrenciasCollectionRef = collection(db, "ocorrencias");

      // await addDoc(ocorrenciasCollectionRef, novaOcorrencia);

      const net = await NetInfo.fetch();

    if (net.isConnected) {
      await addDoc(ocorrenciasCollectionRef, novaOcorrencia);
       Alert.alert('Sucesso', 'Ocorrência enviada ao servidor!');
    } else {
      const op = { ...novaOcorrencia };
    if (imageUri) op.imageUri = imageUri; // salva o caminho local da imagem
      await queueOperation(op);
      Alert.alert('Offline', 'Sem conexão. A ocorrência foi salva localmente e será enviada depois.');
}

        

      setEndereco("");
      setDescricao("");
      setSelectedTipo(ocorrenciaOptions[0]);
      setSelectedTempo(ocorrenciaTempo[0]);
      setImageUri(null);
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Erro ao salvar ocorrência: ", error);
      Alert.alert('Erro', 'Houve um problema ao salvar a ocorrência.');
    } finally {
      setIsUploading(false); // Finaliza o estado de "carregando"
    }
  };

  return (
    // 1. KeyboardAvoidingView para evitar que o teclado cubra os inputs
    
<MenuProvider>
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
      
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      
      
      
      
      {/* 2. O conteúdo principal agora é uma View com flex: 1 */}
      {/* justifyContent: 'space-between' empurra o conteúdo para o topo e o botão para o fundo */}
      <View style={styles.innerContainer}>
        <ScrollView keyboardShouldPersistTaps="handled">

        {/* --- CONTEÚDO DO TOPO (CAMPOS DO FORMULÁRIO) --- */}
        <View style={styles.content}>
          <TextInput
            style={styles.input}
            placeholder="Endereço da ocorrência..."
            value={endereco}
            onChangeText={setEndereco}
          />

          <GlassView style={styles.glassMenuContainer} glassEffectStyle="regular" isInteractive>
            {/* ... Seus Menus aqui ... */}
            <Menu>
              <MenuTrigger style={styles.menuTrigger}>
                <Text style={selectedTipo === ocorrenciaOptions[0] ? styles.placeholderText : styles.menuText}>
                  {selectedTipo}
                </Text>
                <FontAwesome6 name="chevron-down" size={16} color="#666" />
              </MenuTrigger>
              <MenuOptions customStyles={{ optionsContainer: styles.menuOptionsContainer }}>
                {ocorrenciaOptions.slice(1).map((option, index) => (
                  <MenuOption key={index} onSelect={() => setSelectedTipo(option)} style={styles.menuOption}>
                    <Text style={styles.menuText}>{option}</Text>
                  </MenuOption>
                ))}
              </MenuOptions>
            </Menu>
            <View style={styles.divider} />
            <Menu>
              <MenuTrigger style={styles.menuTrigger}>
                <Text style={selectedTempo === ocorrenciaTempo[0] ? styles.placeholderText : styles.menuText}>
                  {selectedTempo}
                </Text>
                <FontAwesome6 name="chevron-down" size={16} color="#666" />
              </MenuTrigger>
              <MenuOptions customStyles={{ optionsContainer: styles.menuOptionsContainer }}>
                {ocorrenciaTempo.slice(1).map((option, index) => (
                  <MenuOption key={index} onSelect={() => setSelectedTempo(option)} style={styles.menuOption}>
                    <Text style={styles.menuText}>{option}</Text>
                  </MenuOption>
                ))}
              </MenuOptions>
            </Menu>
          </GlassView>
          
          {imageUri ? (
  <View>
    <TouchableOpacity onPress={handleChoosePhoto}>
      <Image source={{ uri: imageUri }} style={styles.imagePreview} />
    </TouchableOpacity>
    {/* Botão para remover a foto */}
    <TouchableOpacity style={styles.removeImageButton} onPress={() => setImageUri(null)}>
      <FontAwesome6 name="xmark" size={12} color="#FFFFFF" />
    </TouchableOpacity>
  </View>
) : (
  <GlassView style={styles.cameraButton} glassEffectStyle="regular" isInteractive>
    <TouchableOpacity style={styles.touchableArea} onPress={handleChoosePhoto}>
      <FontAwesome6 name="camera" size={20} color="#48B67F" />
      <Text style={styles.cameraButtonText}> Adicionar foto (opcional)</Text>
    </TouchableOpacity>
  </GlassView>
)}

          <TextInput
            style={styles.descricaoInput}
            placeholder="Descrição da ocorrência..."
            value={descricao}
            onChangeText={setDescricao}
            multiline
          />
        </View>

        {/* --- CONTEÚDO DO FUNDO (BOTÃO DE SALVAR) --- */}
        <View style={styles.footer}>
          <GlassView style={styles.saveButton} glassEffectStyle="clear" isInteractive>
            <TouchableOpacity style={styles.touchableArea} onPress={salvarOcorrencia}>
              <Text style={styles.saveButtonText}>
                {isUploading ? 'Salvando...' : 'Salvar Ocorrência'}
              </Text>
            </TouchableOpacity>
          </GlassView>
        </View>
          </ScrollView>
      </View>
      
      

      {/* 3. O cabeçalho continua flutuando por cima de tudo */}
      <GlassContainer style={styles.headerContainer} intensity={100} tint="light">
          <GlassView style={styles.headerButtonGlass} glassEffectStyle="regular" isInteractive>
              <TouchableOpacity onPress={() => router.back()}>
                  <FontAwesome6 name="xmark" size={20} color="#48B67F" />
              </TouchableOpacity>
          </GlassView>
          <GlassView style={styles.headerTitleGlass} glassEffectStyle="regular">
              <Text style={styles.headerTitle}>Nova Ocorrência</Text>
          </GlassView>
          <View style={styles.headerPlaceholder} />
      </GlassContainer>
          </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
</MenuProvider>
  );
}

// ESTILOS UNIFICADOS E RESPONSIVOS
const styles = StyleSheet.create({
  headerContainer: {
    position: 'absolute',
    top: 55,
    left: 20,
    right: 20,
    height: 52,
    borderRadius: 26, // Metade da altura para um visual de "pill"
    overflow: 'hidden', // Essencial para o efeito glass
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', // Espaça os 3 itens uniformemente
    paddingHorizontal: 7, // Pequeno padding interno

  },
  touchableArea: {
    flex: 1, // Faz o botão preencher a GlassView
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  touchableButton: { // Estilo para garantir que o TouchableOpacity preencha a GlassView
        width: '100%',
        height: '100%',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    },
    imagePreview: {
    width: '100%',
    height: 150, // Uma altura mais adequada para o preview
    borderRadius: 15,
    backgroundColor: '#EFEFEF',
  },
  removeImageButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtonGlass: {
    width: 38,
    height: 38,
    borderRadius: 19, // Círculo perfeito
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleGlass: {
    // Não precisa de width/height, se ajusta ao texto
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 15,
  },
  headerTitle: {
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: '#333',
  },
  headerPlaceholder: {
    // Espaçador invisível com a mesma largura do botão
    width: 38,
    height: 38,
  },
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7', // Cor de fundo padrão do iOS
  },innerContainer: {
    flex: 1,
    justifyContent: 'space-between', // Mágica para empurrar o footer para baixo
    paddingTop: 110, // Espaço para o header
    paddingHorizontal: 20,
  },content: {
    gap: 15, // Espaçamento entre os itens do formulário
  },
  footer: {
    paddingBottom: 40, // Margem de segurança na parte inferior
  },
  // Cabeçalho
  headerButtonContainer: {
    gap: 60,
    flexDirection: 'row',
    position: 'absolute',
    top: 55,
    left: 20,
    zIndex: 10,
        alignItems: 'center',
  },
  headerButtonGlass: {
    width: 38,
    height: 38,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitleContainer: {
    position: 'absolute',
    top: 62,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: '600',
  },
  // Inputs e Botões
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  descricaoInput: {
    width: '100%',
    height: 160,
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingTop: 15,
    fontSize: 16,
    textAlignVertical: 'top',
  },
  // Estilos do Glass Menu
  glassMenuContainer: {
    width: '100%',
    borderRadius: 15,
    overflow: 'hidden', // Essencial para o efeito glass funcionar com bordas arredondadas
  },
  menuTrigger: {
    width: '100%',
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
  divider: {
    height: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    marginHorizontal: 15,
  },
  placeholderText: {
    color: '#A9A9A9',
    fontSize: 16,
  },
  menuText: {
    color: '#000',
    fontSize: 16,
  },
  menuOptionsContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    marginTop: 5,
    paddingVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  menuOption: {
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  // Botão de Câmera
  cameraButton: {
    width: '100%',
    height: 300,
    backgroundColor: '#ffffffff', // COR PADRÃO DO APP
    borderRadius: 30,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraButtonText: {
    color: '#48B67F',
    fontSize: 16,
    fontWeight: '600',
  },
  // Botão Salvar
  saveButton: {
    width: '100%',
    height: 50,
    backgroundColor: '#48B67F',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

