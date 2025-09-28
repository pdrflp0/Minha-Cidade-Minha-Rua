
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../Styles';
import { Host } from '@expo/ui/swift-ui';
import { glassEffect, padding } from '@expo/ui/swift-ui/modifiers';
import { GlassView } from 'expo-glass-effect';


export default function TelaLogin() {
  return (
    <View style={styles.ConteinerPrincipal}>
      <View style={styles.viewLogo}>
      <Image style={styles.imagemLogo} source = {require('../../assets/images/Logo.png')}/>
      </View>
      <View style={styles.glassView}>

        <Image style={styles.predios} source = {require('../../assets/images/Predios.png')}/>
        <GlassView style={styles.glassBackground} glassEffectStyle="clear" isInteractive  />
        <GlassView style={styles.glassBackground} glassEffectStyle="clear" isInteractive  />
        

        
        <Text style={styles.title}>Entra na sua conta</Text>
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


        <TouchableOpacity style={styles.botaoEsqueceuSenha}>
          <Text style={styles.textEsqueceuSenha}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoCadastroLogin}>
          <Text style={styles.textoCadastroLogin}>Entrar</Text>
        </TouchableOpacity>
        <View style={styles.viewImagemCeara}>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/LogoCeara.png')}/>
          <Text style={styles.textoImagemCeara}>Apoio, governo do ceará  </Text>
        </View>

      </View>
    </View>
  );
}











