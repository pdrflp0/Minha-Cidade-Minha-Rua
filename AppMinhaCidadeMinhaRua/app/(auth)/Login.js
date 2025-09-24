import React from 'react';
import { View, Text, Image, TextInput, TouchableOpacity } from 'react-native';
import styles from './Styles';
import { StyleSheet } from 'react-native';
import { GlassView } from 'expo-glass-effect';

export default function TelaLogin() {
  return (
    <View style={styles.principal}>
      <View>
        <GlassView style={styles.glassView} />
        <GlassView style={styles.tintedGlassView} glassEffectStyle="clear" />
      </View>
      <View>
        <TextInput style={styles.caixaTextoEsenha} placeholder="Email..." />
        <TextInput style={styles.caixaTextoEsenha} placeholder="Senha..." />

        <TouchableOpacity
          onPress={() => alert('Redirecionar para recuperação de senha')}>
          <Text style={styles.link_esqueceusenha}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <View style={styles.viewImagemCeara}>
          <Image
            source={require('./assets/LogoCeara.png')} // logo do governo do CE
            style={styles.imagemCeara}
            resizeMode="contain"
          />
          <Text style={styles.textoImagemCeara}>Apoio, governo do Ceará</Text>
        </View>

        <GlassView style={styles.glassView} />
        <GlassView style={styles.tintedGlassView} glassEffectStyle="clear" />
      </View>
    </View>
  );
}
