
import { Image,Alert, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback,Keyboard,StyleSheet,Platform, View, Animated } from 'react-native';
import styles from '../Styles';
import { FontAwesome6 } from '@expo/vector-icons';
import React, { useState,useEffect, useRef } from 'react'; // useRef foi adicionado
import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router'; // em todas as telas
import GradientStatusBar from '../(componentes)/GradientStatusBar';

import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from '../firebaseConfig'; // Ajuste o caminho!

export default function TelaEsqueceuSenha() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    // Seus estados continuam aqui...
            // 1. CRIAMOS UM VALOR ANIMADO
            // Usamos useRef para que o valor persista entre as renderizações
            const keyboardOffset = useRef(new Animated.Value(0)).current;
        
            // 2. LÓGICA DE ANIMAÇÃO DENTRO DO useEffect
            useEffect(() => {
                const keyboardWillShow = (event) => {
                    // A animação vai usar a mesma duração da animação nativa do teclado
                    Animated.timing(keyboardOffset, {
                        toValue: event.endCoordinates.height, // A altura final do teclado
                        duration: event.duration,
                        useNativeDriver: false // IMPORTANTE: Precisamos ser 'false' para animar propriedades de layout como padding
                    }).start();
                };
        
                const keyboardWillHide = (event) => {
                    Animated.timing(keyboardOffset, {
                        toValue: 0, // Anima de volta para 0
                        duration: event.duration,
                        useNativeDriver: false
                    }).start();
                };
        
                // Adicionamos os listeners
                const keyboardDidShowListener = Keyboard.addListener('keyboardWillShow', keyboardWillShow);
                const keyboardDidHideListener = Keyboard.addListener('keyboardWillHide', keyboardWillHide);
        
                // Limpeza
                return () => {
                    keyboardDidHideListener.remove();
                    keyboardDidShowListener.remove();
                };
            }, [keyboardOffset]);

            const handlePasswordReset = async () => {
        if (!email) {
            Alert.alert("Erro", "Por favor, insira seu e-mail.");
            return;
        }
        try {
            // Usa a função correta do Firebase
            await sendPasswordResetEmail(auth, email);
            Alert.alert(
                "Verifique seu e-mail", 
                "Se o e-mail estiver cadastrado, um link de redefinição foi enviado."
            );
            router.replace('/(auth)/Login'); // Volta ao Login após o sucesso
        } catch (error) {
            console.error("Erro ao redefinir senha:", error);
            if (error.code === 'auth/invalid-email') {
                Alert.alert("Erro", "O e-mail digitado é inválido.");
            } else {
                Alert.alert("Erro", "Não foi possível enviar o e-mail. Tente novamente.");
            }
        }
    };
  return (
    <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
    <View style={styles.ConteinerPrincipal}>
      <GradientStatusBar />

      <GlassView style={stylesO.headerButtonGlass} glassEffectStyle="clear" isInteractive>
              <TouchableOpacity onPress={() => router.back()}>
                  <FontAwesome6 name="chevron-left" size={20} color="#48B67F" />
              </TouchableOpacity>
          </GlassView>

      <View style={styles.viewLogo}>
      <Image style={styles.imagemLogo} source = {require('../../assets/images/Logo.png')}/>
      </View>
      <Animated.View style={[styles.keyboardAvoidingContainer, { paddingBottom: keyboardOffset }]}>
      <View style={styles.glassView}>

        <Image style={styles.predios} source = {require('../../assets/images/Predios.png')}/>
        <GlassView style={styles.glassBackground} glassEffectStyle="regular" isInteractive  />

        

        
        <Text style={styles.title}>Redefinir senha</Text>
        <TextInput
          style={styles.caixaTextoEsenha}
          placeholder="E-mail..."
          placeholderTextColor="#626262" // Cor do placeholder
          keyboardType="email-address" // Mostra o teclado de e-mail
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />

        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={handlePasswordReset}>
          <Text style={styles.textoCadastroLogin}>Enviar</Text>
        </TouchableOpacity>
        </GlassView>

        <View style={styles.viewImagemCeara}>
          <Text style={styles.textoImagemCeara}>APOIO: </Text>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/LogoCeara.png')}/>
          
        </View>

      </View>
      </Animated.View>
    </View>
    </TouchableWithoutFeedback>
  );
}











const stylesO = StyleSheet.create({
headerButtonGlass: {
    width: 38,
    height: 38,
    borderRadius: 19, // Círculo perfeito
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 20, // Ajuste para iOS e Android
    left: 20,
    zIndex: 2, // Garante que fique acima de outros elementos
  },
});