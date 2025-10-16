import styles from '../Styles';
import { StyleSheet, Platform, Alert, View } from 'react-native';
import React, { useState } from 'react';
import {
  Button,
  Host,
  Text,
  TextField,
  VStack,
  HStack,
  Picker,
} from '@expo/ui/swift-ui';
import { useRouter } from 'expo-router';
import {
  glassEffect,
  padding,
  background,
  cornerRadius,
  frame,
} from '@expo/ui/swift-ui/modifiers';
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
  if (Platform.OS === 'ios') {
    return (
      <View style={styles.conteinerPrincipalOcorrencia}>
        <Host style={styles.botaoVoltar}>
          <HStack spacing={15} alignment="center">
            <Button
              systemImage="xmark"
              modifiers={[
                padding({ all: 10 }),
                glassEffect({
                  glass: {
                    variant: 'clear',
                    interactive: true,
                    shape: 'circle',
                  },
                }),
              ]}
              onPress={() => router.replace('/(tabs)')}
            />
            <Text size={17} weight="semibold">
              Nova Ocorrência
            </Text>
          </HStack>
        </Host>

        <View style={styles.viewOcorrenciaCima}>
          <Host>
            <VStack spacing={20} alignment="center">
              {/* Campo Endereço */}
              <TextField
                placeholder="Endereço da ocorrência..."
                value={endereco}
                onValueChange={setEndereco}
                keyboardType="default"
                modifiers={[
                  frame({ width: 300 }),
                  padding({ all: 10 }),
                  background('#fff'),
                  cornerRadius(20),
                ]}
              />

              {/* Picker Tipo */}
              <Picker
                style={stylesOcorrencia.pickerConteiner}
                options={ocorrenciaOptions}
                selectedIndex={tipoIndex ?? 0}
                label="Tipo de Ocorrência"
                onOptionSelected={({ nativeEvent: { index } }) =>
                  setTipoIndex(index)
                }
                modifiers={[
                  glassEffect({
                    glass: {
                      variant: 'clear',
                      interactive: true,
                      shape: 'roundedRectangle',
                    },
                  }),
                ]}
                variant="menu"
              />

              {/* Picker Tempo */}
              <Picker
                style={stylesOcorrencia.pickerConteiner}
                options={ocorrenciaTempo}
                selectedIndex={tempoIndex ?? 0}
                label="Tempo da Ocorrência"
                onOptionSelected={({ nativeEvent: { index } }) =>
                  setTempoIndex(index)
                }
                modifiers={[
                  glassEffect({
                    glass: {
                      variant: 'clear',
                      interactive: true,
                      shape: 'roundedRectangle',
                    },
                  }),
                ]}
                variant="menu"
              />

              {/* Botão de Câmera */}
              <Button
                systemImage="camera"
                color="#48B67F"
                onPress={() =>
                  Alert.alert('Câmera', 'Você clicou para adicionar uma foto!')
                }
                modifiers={[
                  frame({ width: 320, height: 240 }),
                  background('white'),
                  cornerRadius(20),
                ]}
              >
                Adicionar foto
              </Button>

              {/* Campo Descrição */}
              <TextField
                placeholder="Descrição da Ocorrência..."
                keyboardType="default"
                value={descricao}
                onValueChange={setDescricao}
                axis="vertical"
                modifiers={[
                  frame({ width: 300, height: 140 }),
                  padding({ all: 12 }),
                  background('white'),
                  cornerRadius(20),
                ]}
              />

              {/* Botão Salvar */}
              <Button
                role="default"
                onPress={salvarOcorrencia}
                modifiers={[
                  frame({ width: 260 }),
                  padding({ all: 12 }),
                  background('#48B67F'),
                  cornerRadius(20),
                ]}
              >
                <Text weight="semibold" style={{ color: 'white' }}>
                  Salvar
                </Text>
              </Button>
            </VStack>
          </Host>
        </View>
      </View>
    );
  }

  // ====== Interface Android ======
  else if (Platform.OS === 'android') {
    return (
      <View style={styles.conteinerPrincipalOcorrencia}>
        {/* Campos adaptados Android */}
        <TextField
          placeholder="Endereço da ocorrência..."
          value={endereco}
          onValueChange={setEndereco}
        />

        <Picker
          options={ocorrenciaOptions}
          selectedIndex={tipoIndex}
          onOptionSelected={({ nativeEvent: { index } }) => setTipoIndex(index)}
        />

        <Picker
          options={ocorrenciaTempo}
          selectedIndex={tempoIndex}
          onOptionSelected={({ nativeEvent: { index } }) => setTempoIndex(index)}
        />

        <Button
          systemImage="camera"
          onPress={() =>
            Alert.alert('Câmera', 'Você clicou para adicionar uma foto!')
          }
        >
          Adicionar foto
        </Button>

        <TextField
          placeholder="Descrição da Ocorrência..."
          value={descricao}
          onValueChange={setDescricao}
          multiline
        />

        <Button onPress={salvarOcorrencia}>Salvar</Button>
      </View>
    );
  }
}

const stylesOcorrencia = StyleSheet.create({
  pickerConteiner: {
    width: 300,
    flex: 0.43,
  },
});
