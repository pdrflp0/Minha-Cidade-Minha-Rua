import styles from '../Styles';
import React, { useState } from 'react';
import { View ,Alert} from 'react-native';
import {
  Button,
  ContextMenu,
  Host,
  Text,
  Submenu,
  Switch,
  TextField,
  VStack,
  HStack,
} from '@expo/ui/swift-ui';
import { glassEffect, padding, foregroundStyle, background, cornerRadius, shadow, frame, fixedSize } from '@expo/ui/swift-ui/modifiers';

export default function TelaOcorrencia() {
   const [endereco, setEndereco] = useState('');
  const [descricao, setDescricao] = useState('');

  return (
    <View style={styles.conteinerPrincipalOcorrencia}>

      {/* --- BOTÃO DE VOLTAR --- */}
      <Host style={styles.botaoVoltar}>
        <HStack spacing={15} alignment="center">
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
              <VStack spacing={25} alignment="center">
                <TextField
                placeholder="Endereço da ocorrência..."
                keyboardType="default"
                modifiers={[
                  frame({ width: 300}), // Define a largura
                  padding({ all: 10 }),
                  background('#ffffffff'),
                  cornerRadius(20),
                ]}
              />

              <Button 
                systemImage='plus'
                modifiers={[
                padding({ horizontal: 100, vertical: 7}),
                glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'circle' } }),
                ]}/>

                <Button 
                systemImage='plus'
                modifiers={[
                padding({ horizontal: 100, vertical: 7}),
                glassEffect({ glass: { variant: 'clear', interactive: true, shape: 'circle' } }),
                ]}/>

                <Button 
                systemImage='camera'
                color = "#48B67F"
                role = "default"
                modifiers={[
                  frame({ width: 320, height: 240 }), // Define largura e altura
                background('white'),
                cornerRadius(20),

                ]}
                >Adicionar foto</Button>

                <TextField
                placeholder="Descricao da Ocorrência..."
                keyboardType="default"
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