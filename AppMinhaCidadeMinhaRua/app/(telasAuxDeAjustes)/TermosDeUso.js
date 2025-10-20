import { StatusBar } from 'react-native';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from 'expo-router';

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
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
       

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
          Ao continuar, você aceita esses termos.
        </Text>

        <TouchableOpacity style={styles.button} onPress={() => router.replace('/(tabs)/Ajustes')}>
          <Text style={styles.buttonText}>Voltar</Text>
        </TouchableOpacity>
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
  },
});