import React, { useState,useEffect, useRef } from 'react'; // useRef foi adicionado
import { 
    Image, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, 
    Keyboard, View, Platform, StyleSheet, Animated, Alert // Animated foi adicionado
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig'; // Ajuste o caminho!

import styles from '../Styles';
import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

export default function TelaLogin() {
    const router = useRouter();

    // 1. CRIAMOS UM VALOR ANIMADO
    // Usamos useRef para que o valor persista entre as renderizações
    const keyboardOffset = useRef(new Animated.Value(0)).current;
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');


    // 2. LÓGICA DE ANIMAÇÃO DENTRO DO useEffect
    useEffect(() => {
        const keyboardWillShow = (event) => {
            // A animação vai usar a mesma duração da animação nativa do teclado
            Animated.timing(keyboardOffset, {
                toValue: 150, // A altura final do teclado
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

    // Dentro do seu componente TelaLogin

const handleSignIn = async () => {
    if (!email || !senha) {
        Alert.alert("Erro", "Por favor, preencha e-mail e senha.");
        return;
    }

    try {
        // Tenta logar o usuário no Firebase
        const userCredential = await signInWithEmailAndPassword(auth, email, senha);
        const user = userCredential.user;
        console.log('Usuário logado:', user.uid);
        // Navegue para a tela principal (tabs) após o login
        router.replace('/(tabs)'); 
    } catch (error) {
        console.error("Erro no login:", error);
        if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
             Alert.alert("Erro", "E-mail ou senha inválidos.");
        } else {
             Alert.alert("Erro", "Não foi possível fazer login. Tente novamente.");
        }
    }
};

// No seu botão "Entrar", chame esta função no onPress:
// onPress={handleSignIn}

    return (
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.ConteinerPrincipal}>
                <GradientStatusBar />
                <View style={styles.viewLogo}>
                    <Image style={styles.imagemLogo} source={require('../../assets/images/Logo.png')} />
                </View>
                
                {/* 3. SUBSTITUÍMOS O KAV POR UMA Animated.View */}
                <Animated.View style={[localStyles.animatedContainer, { paddingBottom: keyboardOffset }]}>
                    <View style={styles.glassView}>
                        <Image style={styles.predios} source={require('../../assets/images/Predios.png')} />
                        <GlassView style={styles.glassBackground} glassEffectStyle="regular" isInteractive />

                        {/* ... O resto do seu formulário continua aqui ... */}
                        <Text style={styles.title}>Entrar na sua conta</Text>
                        
                        <TextInput 
                        style={styles.caixaTextoEsenha} 
                        placeholder="E-mail..." 
                        value={email} // <-- MUDANÇA AQUI
                        onChangeText={setEmail} // <-- MUDANÇA AQUI
                        keyboardType="email-address" 
                        autoCapitalize="none"
                        />

                        <TextInput 
                        style={styles.caixaTextoEsenha}
                         placeholder="Senha..." 
                         secureTextEntry 
                         value={senha} // <-- MUDANÇA AQUI
                         onChangeText={setSenha} // <-- MUDANÇA AQUI
                         autoCapitalize="none"
                         />

                        <TouchableOpacity style={styles.botaoEsqueceuSenha} onPress={() => router.push('/(auth)/esqueceuSenha')}>
                            <Text style={styles.textEsqueceuSenha}>Esqueceu a senha?</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.botaonaopossuiconta} onPress={() => router.push('/(auth)/Cadastro')}>
                            <Text style={styles.textnaopossuiconta}>Não possui conta?</Text>
                        </TouchableOpacity>
                        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
                            <TouchableOpacity style={styles.botaoCadastroLogin} onPress={handleSignIn}>
                                <Text style={styles.textoCadastroLogin}>Entrar</Text>
                            </TouchableOpacity>
                        </GlassView>
                    </View>
                </Animated.View>

                <View style={styles.viewImagemCeara}>
                    <Text style={styles.textoImagemCeara}>APOIO: </Text>
                    <Image style={styles.imagemCeara} source={require('../../assets/images/LogoCeara.png')} />
                </View>
            </View>
        </TouchableWithoutFeedback>
    );
}

// 4. ADICIONE ESTE NOVO ESTILO
const localStyles = StyleSheet.create({
    animatedContainer: {
        flex: 1, // Ocupa todo o espaço disponível
        width: '100%',
    },
});