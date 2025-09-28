
import { Image, Text, TextInput, TouchableOpacity, View, Platform } from 'react-native';
import styles from '../Styles';
import React, { useState } from 'react';
import { GlassView } from 'expo-glass-effect';
import {
  Button,
  Host,
  Text as TextIos,
  TextField,
  VStack,
  HStack,
  Picker,
  View as ViewIos,
} from '@expo/ui/swift-ui';
import { glassEffect, padding, foregroundStyle, background, cornerRadius, shadow, frame, fixedSize } from '@expo/ui/swift-ui/modifiers';
//teste

export default function Telacadastro() {
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const [ripitaSenha, setRepitaSenha] = useState('');
  const [nome, setNome] = useState('');
  if (Platform.OS === 'android') {
  return (
    
    <View style={styles.ConteinerPrincipal}>
      <View style={styles.viewLogo}>
      <Image style={styles.imagemLogo} source = {require('../../assets/images/Logo.png')}/>
      </View>
      <View style={styles.glassView}>

        <Image style={styles.predios} source = {require('../../assets/images/Predios.png')}/>
        <GlassView style={styles.glassBackground} glassEffectStyle="clear" isInteractive  />
        <GlassView style={styles.glassBackground} glassEffectStyle="clear" isInteractive  />
        
        <Text style={styles.title}>Crie sua conta</Text>
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="Nome completo..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="default"
          autoCapitalize="none"
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="E-mail..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="email-address" // Mostra o teclado de e-mail
          autoCapitalize="none"
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="Senha..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="default" // Mostra o teclado de e-mail
          autoCapitalize="none"
          secureTextEntry
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="confirmar senha..."
          placeholderTextColor="#626262" // Cor do placeholder 
          autoCapitalize="none"
          keyboardType="default"
          secureTextEntry
          
        />
        <TouchableOpacity style={styles.botaoCadastroLogin}>
          <Text style={styles.textoCadastroLogin}>Criar Conta</Text>
        </TouchableOpacity>
        <View style={styles.viewImagemCeara}>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/LogoCeara.png')}/>
          <Text style={styles.textoImagemCeara}>Apoio, governo do ceará  </Text>
        </View>

      </View>
    </View>
  );
}else if (Platform.OS === 'ios') {
  return (
    <View style={styles.ConteinerPrincipal}>
      <View style={styles.viewLogo}>
      <Image style={styles.imagemLogo} source = {require('../../assets/images/Logo.png')}/>
      </View>
      <View style={styles.glassView}>

        <Image style={styles.predios} source = {require('../../assets/images/Predios.png')}/>
        <Host >
          <VStack alignment="center" spacing={25}
          modifiers={[
                glassEffect({ glass: { variant: 'regular', shape: 'rectangle' ,}  }),
              ]}>
                <Text style={styles.title}>Crie sua conta</Text>
                <TextField
                  placeholder="Nome completo..."
                  value={nome}
                  onValueChange={setNome}
                  keyboardType="default"
                  modifiers={[
                    frame({ width: 300}), // Define a largura
                    padding({ all: 10 }),
                    background('#ffffffff'),
                    cornerRadius(20),
                    ]}/>
                    <TextField
                    
                  placeholder="E-mail..."
                  value={email}
                  onValueChange={setEmail}
                  keyboardType="email-address"
                  modifiers={[
                    frame({ width: 300}), // Define a largura
                    padding({ all: 10 }),
                    background('#ffffffff'),
                    cornerRadius(20),
                    ]}/>
                    <TextField
                    
                  placeholder="Senha..."
                  value={senha}
                  onValueChange={setSenha}
                  keyboardType="default"
                  secureTextEntry = {true}
                  modifiers={[
                    frame({ width: 300}), // Define a largura
                    padding({ all: 10 }),
                    background('#ffffffff'),
                    cornerRadius(20),
                    ]}/>
                    <TextField
                  secureTextEntry
                  placeholder="Comfirmar Senha..."
                  value={ripitaSenha}
                  onValueChange={setRepitaSenha}
                  keyboardType="default"
                  modifiers={[
                    frame({ width: 300}), // Define a largura
                    padding({ all: 10 }),
                    background('#ffffffff'),
                    cornerRadius(20),
                    ]}/>


                    <View style={styles.viewImagemCeara}>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/LogoCeara.png')}/>
          <Text style={styles.textoImagemCeara}>Apoio, governo do ceará  </Text>
        </View>
                    
          </VStack>
        </Host>
      </View>
    </View>
  );
}
}











