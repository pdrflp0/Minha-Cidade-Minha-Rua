import { 
  StyleSheet, Platform, Alert, View, TextInput, TouchableOpacity, 
  KeyboardAvoidingView, ScrollView, Text, Keyboard, 
  TouchableWithoutFeedback, Image 
} from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import React, { useState } from 'react';
import { GlassContainer, GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router';
import { db, storage } from './firebaseConfig';
import { BlurView } from 'expo-blur';
import * as ImagePicker from 'expo-image-picker';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { collection, addDoc } from "firebase/firestore";
import NetInfo from '@react-native-community/netinfo';
import { queueOperation } from './(offline)/OflineSync';

import {
  Menu,
  MenuOptions,
  MenuOption,
  MenuTrigger,
  MenuProvider,
} from 'react-native-popup-menu';

export default function TelaOcorrencia() {
  const router = useRouter();

  const [imageUri, setImageUri] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');
  const ocorrenciaOptions = ['Tipo de ocorrência...', 'Buraco na rua', 'Poste queimado', 'Árvore caída', 'Lixo acumulado'];
  const ocorrenciaTempo = ['Tempo da ocorrência...', 'Menos de 30 dias', 'Entre 30 e 90 dias', 'Mais de 90 dias'];
  const [selectedTipo, setSelectedTipo] = useState(ocorrenciaOptions[0]);
  const [selectedTempo, setSelectedTempo] = useState(ocorrenciaTempo[0]);

  // --- CÂMERA ---
  const handleChoosePhoto = async () => {
    const permissionResult = await ImagePicker.requestCameraPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert("Permissão Negada!", "Você precisa permitir o acesso à câmera para tirar fotos.");
      return;
    }

    const pickerResult = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.5,
    });

    if (!pickerResult.canceled) {
      setImageUri(pickerResult.assets[0].uri);
    }
  };

  // --- UPLOAD IMAGEM ---
  const uploadImageAsync = async (uri) => {
    const blob = await new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();
      xhr.onload = () => resolve(xhr.response);
      xhr.onerror = () => reject(new TypeError("Network request failed"));
      xhr.responseType = "blob";
      xhr.open("GET", uri, true);
      xhr.send(null);
    });

    const fileName = `ocorrencia_${Date.now()}.jpg`;
    const storageRef = ref(storage, `images/${fileName}`);
    await uploadBytes(storageRef, blob);
    blob.close();

    return await getDownloadURL(storageRef);
  };

  // --- SALVAR OCORRÊNCIA ---
  const salvarOcorrencia = async () => {
    if (isUploading) return;

    if (!endereco.trim() || !descricao.trim() || selectedTipo === ocorrenciaOptions[0] || selectedTempo === ocorrenciaTempo[0]) {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
      return;
    }

    setIsUploading(true);

    try {
      let imageUrl = null;
      if (imageUri) imageUrl = await uploadImageAsync(imageUri);

      const novaOcorrencia = {
        endereco,
        descricao,
        tipo: selectedTipo,
        tempo: selectedTempo,
        imageUrl,
        dataEnvio: new Date().toISOString(),
        status: "Aberto",
      };

      const net = await NetInfo.fetch();

      if (net.isConnected) {
        // 🔹 Se online → envia pro Firebase
        await addDoc(collection(db, "ocorrencias"), novaOcorrencia);
        Alert.alert('Sucesso', 'Ocorrência enviada ao servidor!');
      } else {
        // 🔹 Se offline → guarda localmente
        const op = { ...novaOcorrencia };
        if (imageUri) op.imageUri = imageUri;
        await queueOperation(op);
        Alert.alert('Offline', 'Sem conexão. A ocorrência foi salva localmente e será enviada depois.');
      }

      // Reset dos campos
      setEndereco('');
      setDescricao('');
      setSelectedTipo(ocorrenciaOptions[0]);
      setSelectedTempo(ocorrenciaTempo[0]);
      setImageUri(null);
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Erro ao salvar ocorrência: ", error);
      Alert.alert('Erro', 'Houve um problema ao salvar a ocorrência.');
    } finally {
      setIsUploading(false);
    }
  };

  // --- IF iOS ---
  if (Platform.OS === 'ios') {
    return (
      <MenuProvider>
        <GlassContainer style={styles.container} intensity={100} tint="light">
          <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <KeyboardAvoidingView behavior="padding" style={styles.innerContainer}>
              <ScrollView keyboardShouldPersistTaps="handled">
                {/* Campo Endereço */}
                <TextInput
                  style={styles.input}
                  placeholder="Endereço da ocorrência..."
                  value={endereco}
                  onChangeText={setEndereco}
                />

                {/* Menus */}
                <GlassView style={styles.glassMenuContainer} glassEffectStyle="regular" isInteractive>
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

                {/* Foto */}
                {imageUri ? (
                  <View>
                    <TouchableOpacity onPress={handleChoosePhoto}>
                      <Image source={{ uri: imageUri }} style={styles.imagePreview} />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.removeImageButton} onPress={() => setImageUri(null)}>
                      <FontAwesome6 name="xmark" size={12} color="#FFF" />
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

                {/* Descrição */}
                <TextInput
                  style={styles.descricaoInput}
                  placeholder="Descrição da ocorrência..."
                  value={descricao}
                  onChangeText={setDescricao}
                  multiline
                />

                {/* Botão Salvar */}
                <GlassView style={styles.saveButton} glassEffectStyle="clear" isInteractive>
                  <TouchableOpacity style={styles.touchableArea} onPress={salvarOcorrencia}>
                    <Text style={styles.saveButtonText}>{isUploading ? 'Salvando...' : 'Salvar Ocorrência'}</Text>
                  </TouchableOpacity>
                </GlassView>
              </ScrollView>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </GlassContainer>
      </MenuProvider>
    );
  }

  // --- IF ANDROID ---
  if (Platform.OS === 'android') {
    return (
      <View style={stylesAndroid.container}>
        <BlurView intensity={95} tint="light" style={stylesAndroid.blurBackground}>
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <KeyboardAvoidingView behavior="height" style={stylesAndroid.inner}>
              <ScrollView contentContainerStyle={stylesAndroid.scroll}>
                <View style={stylesAndroid.card}>
                  <Text style={stylesAndroid.title}>Nova Ocorrência (Android)</Text>

                  <TextInput
                    style={stylesAndroid.input}
                    placeholder="Endereço..."
                    placeholderTextColor="rgba(0,0,0,0.5)"
                    value={endereco}
                    onChangeText={setEndereco}
                  />

                  <TextInput
                    style={stylesAndroid.input}
                    placeholder="Descrição..."
                    placeholderTextColor="rgba(0,0,0,0.5)"
                    value={descricao}
                    onChangeText={setDescricao}
                  />

                  <TouchableOpacity style={stylesAndroid.saveButton} onPress={salvarOcorrencia}>
                    <Text style={stylesAndroid.saveButtonText}>
                      {isUploading ? 'Salvando...' : 'Salvar Ocorrência'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </ScrollView>
            </KeyboardAvoidingView>
          </TouchableWithoutFeedback>
        </BlurView>
      </View>
    );
  }

  return null;
}

// --- ESTILOS iOS ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F2F7', paddingTop: 70, paddingHorizontal: 20 },
  innerContainer: { flex: 1, justifyContent: 'space-between' },
  input: { width: '100%', height: 50, backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 15, fontSize: 16, marginBottom: 10 },
  descricaoInput: { width: '100%', height: 150, backgroundColor: '#fff', borderRadius: 15, padding: 15, textAlignVertical: 'top' },
  cameraButton: { width: '100%', height: 200, borderRadius: 30, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', marginVertical: 10 },
  cameraButtonText: { color: '#48B67F', fontWeight: '600' },
  saveButton: { width: '100%', height: 50, backgroundColor: '#48B67F', borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginTop: 15 },
  saveButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  glassMenuContainer: { borderRadius: 15, overflow: 'hidden', marginBottom: 10 },
  menuTrigger: { height: 50, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 15 },
  placeholderText: { color: '#A9A9A9', fontSize: 16 },
  menuText: { color: '#000', fontSize: 16 },
  divider: { height: 1, backgroundColor: 'rgba(0,0,0,0.1)', marginHorizontal: 15 },
  imagePreview: { width: '100%', height: 150, borderRadius: 15, backgroundColor: '#EFEFEF', marginTop: 10 },
  removeImageButton: { position: 'absolute', top: 10, right: 10, backgroundColor: 'rgba(0,0,0,0.6)', width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
});

// --- ESTILOS ANDROID ---
const stylesAndroid = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#e8ecef', justifyContent: 'center' },
  blurBackground: { flex: 1, justifyContent: 'center', padding: 20 },
  inner: { flex: 1, justifyContent: 'center' },
  scroll: { flexGrow: 1, justifyContent: 'center' },
  card: {
    borderRadius: 25,
    padding: 25,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderColor: 'rgba(255,255,255,0.35)',
    borderWidth: 1,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
  },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 25, textAlign: 'center', color: '#2d3436' },
  input: { height: 50, backgroundColor: 'rgba(255,255,255,0.55)', borderRadius: 15, paddingHorizontal: 15, marginVertical: 10, fontSize: 16, color: '#2d3436' },
  saveButton: { backgroundColor: 'rgba(72, 182, 127, 0.9)', height: 50, borderRadius: 25, alignItems: 'center', justifyContent: 'center', marginTop: 20, elevation: 8 },
  saveButtonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
});
