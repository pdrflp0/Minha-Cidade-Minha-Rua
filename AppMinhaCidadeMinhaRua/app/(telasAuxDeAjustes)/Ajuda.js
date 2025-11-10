import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { FontAwesome6 } from '@expo/vector-icons';
import { GlassContainer, GlassView } from 'expo-glass-effect';

export const navigationOptions = {
  headerShown: false,
};

export default function Ajuda() {
  const router = useRouter();

  const handleVoltar = () => {
    router.back(); // Volta para a tela anterior
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
<GlassView style={[styles.headerButtonGlass, {top: 20}]} glassEffectStyle="regular" isInteractive>
              <TouchableOpacity onPress={() => router.replace('/(tabs)/Ajustes')}>
                  <FontAwesome6 name="xmark" size={50} color="#48B67F" />
              </TouchableOpacity>
        <Text style={styles.sectionTitle}>Perguntas Frequentes</Text>
        
          </GlassView>

        <Text style={styles.question}>1. Como faço para criar uma conta?</Text>
        <Text style={styles.answer}>
          Basta clicar em "Cadastrar" na tela inicial e preencher seus dados corretamente.
        </Text>

        <Text style={styles.question}>2. Como posso notificar um problema de mobilidade?</Text>
        <Text style={styles.answer}>
          Acesse o mapa, toque no botão de adicionar, tire uma foto e descreva o problema.
        </Text>

        <Text style={styles.question}>3. As fotos ficam visíveis para todos?</Text>
        <Text style={styles.answer}>
          Sim, todas as notificações são públicas para ajudar outros usuários na cidade.
        </Text>

        <Text style={styles.question}>4. Posso editar ou excluir uma notificação que enviei?</Text>
        <Text style={styles.answer}>
          No momento, não é possível editar. Mas você pode solicitar a exclusão entrando em contato com o suporte.
        </Text>

        <Text style={styles.sectionTitle}>Ainda precisa de ajuda?</Text>
        <Text style={styles.answer}>
          Envie um e-mail para {' '}
          <Text style={styles.email}>suporte@mobilifor.com</Text>{' '}
          ou entre em contato pelo WhatsApp: (85) 91234-5678.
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
    paddingBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#007BFF',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
  },
  question: {
    fontSize: 16,
    fontWeight: '500',
    marginTop: 10,
  },
  answer: {
    fontSize: 15,
    color: '#333',
    marginTop: 4,
    lineHeight: 22,
  },
  email: {
    color: '#007BFF',
    fontWeight: 'bold',
  },
  button: {
    marginTop: 30,
    backgroundColor: '#fff',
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