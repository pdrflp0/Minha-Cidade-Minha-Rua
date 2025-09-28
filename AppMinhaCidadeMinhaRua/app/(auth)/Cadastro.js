
import { Image, Text, TextInput, TouchableOpacity, View, Platform } from 'react-native';
import styles from '../Styles';
import React, { useState } from 'react';
import { GlassView } from 'expo-glass-effect';
//teste

export default function Telacadastro() {
  const [senha, setSenha] = useState('');
  const [email, setEmail] = useState('');
  const [ripitaSenha, setRepitaSenha] = useState('');
  const [nome, setNome] = useState('');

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
          value={nome}
          onValueChange={setNome}
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="E-mail..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="email-address" // Mostra o teclado de e-mail
          autoCapitalize="none"
          value={email}
          onValueChange={setEmail}
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="Senha..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="default" // Mostra o teclado de e-mail
          autoCapitalize="none"
          secureTextEntry
          value={senha}
          onValueChange={setSenha}
        />
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="confirmar senha..."
          placeholderTextColor="#626262" // Cor do placeholder 
          autoCapitalize="none"
          keyboardType="default"
          secureTextEntry
          value={ripitaSenha}
          onValueChange={setRepitaSenha}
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
}












