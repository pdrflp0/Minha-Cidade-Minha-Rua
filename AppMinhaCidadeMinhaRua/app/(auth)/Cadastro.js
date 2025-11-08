import { Image, Text, TextInput,Animated, TouchableOpacity, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, View, StyleSheet } from 'react-native';
import styles from '../Styles'; // Seus estilos principais
import React, { useEffect, useRef } from 'react'; // useRef foi adicionado

import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

export default function Telacadastro() {
    const router = useRouter();
    // Seus estados continuam aqui...
        // 1. CRIAMOS UM VALOR ANIMADO
        // Usamos useRef para que o valor persista entre as renderizações
        const keyboardOffset = useRef(new Animated.Value(0)).current;
    
        // 2. LÓGICA DE ANIMAÇÃO DENTRO DO useEffect
        useEffect(() => {
            const keyboardWillShow = (event) => {
                // A animação vai usar a mesma duração da animação nativa do teclado
                Animated.timing(keyboardOffset, {
                    toValue: 650, // A altura final do teclado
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
        // 1. O TouchableWithoutFeedback agora envolve o container principal
        <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
            <View style={styles.ConteinerPrincipal}>
                <GradientStatusBar />

                {/* --- ELEMENTOS FIXOS NO TOPO --- */}
                <View style={styles.viewLogo}>
                    <Image style={styles.imagemLogo} source={require('../../assets/images/Logo.png')} />
                </View>

                {/* 2. KeyboardAvoidingView envolve APENAS o formulário de vidro */}
                <Animated.View style={[styles.keyboardAvoidingContainer, { paddingBottom: keyboardOffset }]}>
                    <View style={styles.glassView}>
                        {/* Imagem dos prédios agora está DENTRO e posicionada no fundo do glassView */}
                        <Image style={styles.predios} source={require('../../assets/images/Predios.png')} />
                        <GlassView style={styles.glassBackground} glassEffectStyle="regular" isInteractive />

                        <Text style={styles.title}>Crie sua conta</Text>
                        <TextInput style={styles.caixaTextoEsenha} placeholder="Nome completo..." placeholderTextColor="#626262" />
                        <TextInput style={styles.caixaTextoEsenha} placeholder="E-mail..." placeholderTextColor="#626262" keyboardType="email-address" />
                        <TextInput style={styles.caixaTextoEsenha} placeholder="Senha..." placeholderTextColor="#626262" secureTextEntry />
                        <TextInput style={styles.caixaTextoEsenha} placeholder="confirmar senha..." placeholderTextColor="#626262" secureTextEntry />

                        <TouchableOpacity style={styles.botaonaopossuiconta} onPress={() => router.replace('/(auth)/Login')}>
                            <Text style={styles.textnaopossuiconta}>Já possui conta?</Text>
                        </TouchableOpacity>

                        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
                            <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.replace('/(tabs)')}>
                                <Text style={styles.textoCadastroLogin}>Criar conta</Text>
                            </TouchableOpacity>
                        </GlassView>
                    </View>
                </Animated.View>

                {/* 3. Imagem de apoio está FORA do KAV e posicionada absolutamente */}
                <View style={styles.viewImagemCeara}>
                    <Text style={styles.textoImagemCeara}>APOIO: </Text>
                    <Image style={styles.imagemCeara} source={require('../../assets/images/LogoCeara.png')} />
                </View>

            </View>
        </TouchableWithoutFeedback>
    );
}