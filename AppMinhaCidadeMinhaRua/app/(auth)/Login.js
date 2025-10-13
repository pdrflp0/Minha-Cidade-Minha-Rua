
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../Styles';
import { Host } from '@expo/ui/swift-ui';
import { glassEffect, padding } from '@expo/ui/swift-ui/modifiers';
import { GlassView } from 'expo-glass-effect';
import { useRouter } from 'expo-router'; // em todas as telas


export default function TelaLogin() {
    const router = useRouter();
  return (
    <View style={styles.ConteinerPrincipal}>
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


        <TouchableOpacity style={styles.botaoEsqueceuSenha}>
          <Text style={styles.textEsqueceuSenha}>Esqueceu a senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.push('/(tabs)/Mapa')}>
          <Text style={styles.textoCadastroLogin}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.replace('/(auth)/Cadastro')}>
          <Text style={styles.textnaopossuiconta}>Não possui conta?</Text>
        </TouchableOpacity>

        <View style={styles.viewImagemCeara}>
          <Text style={styles.textoImagemCeara}>APOIO: </Text>
          <Image style={styles.imagemCeara} source = {require('../../assets/images/logoCeara.png')}/>
          
        </View>

      </View>
    </View>
  );
}











