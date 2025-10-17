
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../Styles';

import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router'; // em todas as telas
import GradientStatusBar from '../componentes/GradientStatusBar';


export default function TelaLogin() {
    const router = useRouter();
  return (
    <View style={styles.ConteinerPrincipal}>
      <GradientStatusBar />
      <View style={styles.viewLogo}>
      <Image style={styles.imagemLogo} source = {require('../../assets/images/Logo.png')}/>
      </View>
      <View style={styles.glassView}>

        <Image style={styles.predios} source = {require('../../assets/images/Predios.png')}/>
        <GlassView style={styles.glassBackground} glassEffectStyle="regular" isInteractive  />

        

        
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


        <TouchableOpacity style={styles.botaoEsqueceuSenha} onPress={() => router.replace('/(auth)/esqueceuSenha')}>
          <Text style={styles.textEsqueceuSenha}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
          <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.replace('/(tabs)')}>
          <Text style={styles.textoCadastroLogin}>Entrar</Text>
        </TouchableOpacity>
        </GlassView>
        

        <GlassView style={styles.EntrarVidro} glassEffectStyle="clear" isInteractive>
          <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.replace('/(auth)/Cadastro')}>
          <Text style={styles.textnaopossuiconta}>Não possui conta?</Text>
        </TouchableOpacity>
        </GlassView>
        

        <View style={styles.viewImagemCeara}>
          <Text style={styles.textoImagemCeara}>APOIO: </Text>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/LogoCeara.png')}/>
          
        </View>

      </View>
    </View>
  );
}











