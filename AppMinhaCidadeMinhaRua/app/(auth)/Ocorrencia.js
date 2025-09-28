import styles from '../Styles';
import { StyleSheet, Platform } from 'react-native';
import React, { useState } from 'react';
import { View ,Alert} from 'react-native';
import {
  Button,
  Host,
  Text,
  TextField,
  VStack,
  HStack,
  Picker,
} from '@expo/ui/swift-ui';
import {
  Button as ComposeButton,
  Text as ComposeText,
  TextField as ComposeTextField,
  Picker as ComposePicker,
} from '@expo/ui/jetpack-compose';
import { glassEffect, padding, foregroundStyle, background, cornerRadius, shadow, frame, fixedSize } from '@expo/ui/swift-ui/modifiers';


export default function TelaOcorrencia() {
  const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0); // Inicia com o primeiro item selecionado

  const ocorrenciaOptions = ['Tipo de ocorrência...','Buraco na rua', 'Poste queimado', 'Árvore caída', 'Lixo acumulado'];
  const ocorrenciaTempo = ['Tempo da ocorrência...','Menos de 30 dia', 'Entre 30 e 90 dias', 'Mais de 90 dias'];
if (Platform.OS === 'ios') {
  return (
    <View style={styles.conteinerPrincipalOcorrencia}>

      {/* --- BOTÃO DE VOLTAR --- */}
      <Host style={styles.botaoVoltar}>
        <HStack spacing={15} alignment="center"
        modifiers={[
      glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'circle' } }),
    ]}>
          <Button 
          systemImage='xmark'
          modifiers={[
            padding({ all: 10 }),
            glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'circle' } }),
          ]}
        />

        <Text size={17} weight="semibold">
          Nova Ocorrência
        </Text>
        </HStack>
        
      </Host>

      {/* --- CONTEÚDO CENTRAL --- */}
          <View style={styles.viewOcorrenciaCima}>
            <Host >
              <VStack spacing={20} alignment="center">
                <TextField
                placeholder="Endereço da ocorrência..."
                value={endereco}
                onValueChange={setEndereco}
                keyboardType="default"
                modifiers={[
                  frame({ width: 300}), // Define a largura
                  padding({ all: 10 }),
                  background('#ffffffff'),
                  cornerRadius(20),
                ]}
              />

                <Picker style ={stylesOcorrencia.pickerConteiner}
              options={ocorrenciaOptions}
              selectedIndex={selectedIndex ?? 0}
              label='Tipo de Ocorrência'
              onOptionSelected={({ nativeEvent: { index } }) => {
                if (index > 0){
                  setSelectedIndex(index);
                } else{
                  setSelectedIndex(index);
                }
                }}
                modifiers={[
                glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'roundedRectangle' } }),]}
                variant="menu"/>
                

                <Picker style ={stylesOcorrencia.pickerConteiner}
              options={ocorrenciaTempo}
              selectedIndex={selectedIndex ?? 0}
              label='tempo da Ocorrência'
              onOptionSelected={({ nativeEvent: { index } }) => {
                if (index > 0){
                  setSelectedIndex(index);
                } else{
                  setSelectedIndex(index);
                }
                }}
                modifiers={[
                glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'roundedRectangle' } }),]}
                variant="menu"/>
                

              
              

                <Button 
                systemImage='camera'
                color = "#48B67F"
                role = "default"
                onPress={() => Alert.alert("Câmera", "Você clicou para adicionar uma foto!")}
                modifiers={[
                  frame({ width: 320, height: 240 }), // Define largura e altura
                background('white'),
                cornerRadius(20),

                ]}
                >Adicionar foto</Button>

                <TextField
                placeholder="Descricao da Ocorrência..."
                keyboardType="default"
                value={descricao}
              onValueChange={setDescricao}
                placeholderTextColor="#626262" // Cor do placeholder
                autoCapitalize="none"
                axis="vertical"
                modifiers={[
                  frame({ width: 300, height: 140 }), // Define largura e altura
                padding({ all: 12 }),
                background('white'),
                cornerRadius(20),
                ]}
              />

              <Button
              role = "default"
              onPress={() => Alert.alert("Salvar", "Ocorrência salva com sucesso!")}
              modifiers={[
                frame({ width: 260 }),
                padding({ all: 12 }),
                background('#48B67F'), // Cor verde do seu design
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
else if (Platform.OS === 'android') {
    return (
      <View style={styles.conteinerPrincipalOcorrencia}>
        {/* Campo de Endereço */}
        <ComposeTextInput
          placeholder="Endereço da ocorrência..."
          value={endereco}
          onChangeText={setEndereco}
        />

        {/* Picker Tipo */}
        <ComposePicker
          selectedIndex={tipoIndex}
          options={ocorrenciaOptions}
          onOptionSelected={({ nativeEvent: { index } }) => setTipoIndex(index)}
        />

        {/* Picker Tempo */}
        <ComposePicker
          selectedIndex={tempoIndex}
          options={ocorrenciaTempo}
          onOptionSelected={({ nativeEvent: { index } }) => setTempoIndex(index)}
        />

        {/* Botão da câmera */}
        <ComposeButton
          onPress={() => Alert.alert("Câmera", "Você clicou para adicionar uma foto!")}
        >
          Adicionar foto
        </ComposeButton>

        {/* Campo de Descrição */}
        <ComposeTextInput
          placeholder="Descrição da Ocorrência..."
          value={descricao}
          onChangeText={setDescricao}
          multiline
        />

        {/* Botão Salvar */}
        <ComposeButton
          onPress={() => Alert.alert("Salvar", "Ocorrência salva com sucesso!")}
        >
          Salvar
        </ComposeButton>
      </View>
    );
  }
}

const stylesOcorrencia = StyleSheet.create({
  pickerConteiner:{
    width: 500,
    height: 500,
    flex:0.43,




  },
})