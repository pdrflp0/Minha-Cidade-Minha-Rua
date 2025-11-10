import { StatusBar } from 'react-native';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { GlassContainer, GlassView } from 'expo-glass-effect';


export const navigationOptions = {
  headerShown: false,
};

export default function TermosDeUso() {
  const router = useRouter();

  const handleAceitar = () => {
    router.back(); // ou router.push('/Home')
  };

  return (


    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
       <GlassView style={[styles.headerButtonGlass,{top: 20, right: 5}]} glassEffectStyle="regular" isInteractive>
              <TouchableOpacity onPress={() => router.replace('/(tabs)/Ajustes')}>
                 <FontAwesome6 name="xmark" size={50} color="#48B67F" />
              </TouchableOpacity>
          </GlassView>
      <StatusBar style="auto" />
      
       

        <Text style={styles.subheading}>Bem-vindo ao nosso aplicativo de mobilidade urbana em Fortaleza!
            Os termos de uso deste app são:</Text>

        <Text style={styles.text}>
          
          1. Você deve fornecer informações verdadeiras ao se cadastrar.
          {'\n'}
          2. Ao postar fotos, certifique-se de que elas não contenham conteúdo ofensivo, ilegal ou pessoal (como rostos sem permissão).
          {'\n'}
          3. As notificações enviadas devem ser sobre problemas reais de mobilidade urbana.
          {'\n'}
          4. Você autoriza o uso das imagens para fins de melhoria do serviço e compartilhamento com órgãos públicos.
          {'\n'}
          5. O aplicativo não se responsabiliza por ações tomadas com base nas informações compartilhadas pelos usuários.
          {'\n'}
          6. O uso indevido pode resultar em suspensão ou exclusão da conta.
          {'\n\n'}
          
        </Text>

       
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subheading: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000000ff',
    marginBottom: 20,
    textAlign: 'center',
  },
  text: {
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#fFF',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#000000ff',
    fontWeight: 'bold',
    fontSize: 16,
  },headerButtonGlass: {
  top: 2, // distância do topo (ajuste conforme seu layout)
  right: -10, // move para o lado direito da tela
  padding: 10,
  borderRadius: 20,
  zIndex: 999,      // garante que fica acima dos outros
  elevation: 10, 
},
});