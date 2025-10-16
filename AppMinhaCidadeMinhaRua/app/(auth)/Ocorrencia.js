import styles from '../Styles';
import { StyleSheet, Platform, Alert, View, TextInput, TouchableOpacity, Button, Text } from 'react-native';
import { FontAwesome6 } from '@expo/vector-icons';
import React, { useState } from 'react';
import { GlassView, GlassContainer } from 'expo-glass-effect';

import { useRouter } from 'expo-router';

import { db } from '../firebaseConfig'; //  Importa o Firestore

export default function TelaOcorrencia() {
  const router = useRouter();

  // Estados dos campos
  const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [tipoIndex, setTipoIndex] = useState(0);
  const [tempoIndex, setTempoIndex] = useState(0);

  const ocorrenciaOptions = [
    'Tipo de ocorrência...',
    'Buraco na rua',
    'Poste queimado',
    'Árvore caída',
    'Lixo acumulado',
  ];

  const ocorrenciaTempo = [
    'Tempo da ocorrência...',
    'Menos de 30 dias',
    'Entre 30 e 90 dias',
    'Mais de 90 dias',
  ];

  //  Função de envio ao Firestore
  const salvarOcorrencia = async () => {
    if (
      endereco.trim() &&
      descricao.trim() &&
      tipoIndex > 0 &&
      tempoIndex > 0
    ) {
      const novaOcorrencia = {
        endereco,
        descricao,
        tipo: ocorrenciaOptions[tipoIndex],
        tempo: ocorrenciaTempo[tempoIndex],
        dataEnvio: new Date().toISOString(),
      };

      try {
        await db.collection('ocorrencias').add(novaOcorrencia);
        Alert.alert('Sucesso', 'Ocorrência salva com sucesso!');
        setEndereco('');
        setDescricao('');
        setTipoIndex(0);
        setTempoIndex(0);
        router.replace('/(tabs)');
      } catch (error) {
        Alert.alert('Erro', 'Não foi possível salvar: ' + error.message);
      }
    } else {
      Alert.alert('Atenção', 'Por favor, preencha todos os campos.');
    }
  };

  // ====== Interface iOS ======
  
    return (
      <View style={styles.conteinerPrincipalOcorrencia}>
        <GlassContainer style={stylesOcorrencia.ButaoVoltarGlassConteiner} intensity={100} tint="light">
          <GlassView style={stylesOcorrencia.botaoVoltarGlass} glassEffectStyle="regular" isInteractive>
            <TouchableOpacity onPress={() => router.replace('/(tabs)')}>
              <FontAwesome6 name="xmark" size={20} color="#48B67F" />
            </TouchableOpacity>
          </GlassView>
        </GlassContainer>

        <View style={stylesOcorrencia.tituloContainer}>
          <Text style={stylesOcorrencia.textoTitulo}>Nova Ocorrência</Text>
        </View>
        
      </View>
    );
  }


const stylesOcorrencia = StyleSheet.create({
  pickerConteiner: {
    width: 300,
    flex: 0.43,
  },
  ButaoVoltarGlassConteiner:  {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    top: 50,
    left: 20,
  },
  botaoVoltarGlass: {
    width: 35,
    height: 35,
    borderRadius: 30,
  },
  tituloContainer: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoTitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000ff',
    textAlign: 'center',
  },
});
