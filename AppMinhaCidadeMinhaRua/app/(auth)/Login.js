import React, { useEffect, useRef } from 'react'; // useRef foi adicionado
import { 
    Image, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, 
    Keyboard, View, Platform, StyleSheet, Animated // Animated foi adicionado
} from 'react-native';
import styles from '../Styles';
import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

export default function TelaLogin() {
    const router = useRouter();

    // 1. CRIAMOS UM VALOR ANIMADO
    // Usamos useRef para que o valor persista entre as renderizações
    const keyboardOffset = useRef(new Animated.Value(0)).current;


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
                        <TextInput style={styles.caixaTextoEsenha} placeholder="E-mail..." />
                        <TextInput style={styles.caixaTextoEsenha} placeholder="Senha..." secureTextEntry />
                        <TouchableOpacity style={styles.botaoEsqueceuSenha} onPress={() => router.push('/(auth)/esqueceuSenha')}>
                            <Text style={styles.textEsqueceuSenha}>Esqueceu a senha?</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.botaonaopossuiconta} onPress={() => router.push('/(auth)/Cadastro')}>
                            <Text style={styles.textnaopossuiconta}>Não possui conta?</Text>
                        </TouchableOpacity>
                        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
                            <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.replace('/(tabs)')}>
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