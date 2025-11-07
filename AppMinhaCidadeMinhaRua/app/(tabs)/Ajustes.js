import { View, Text, StyleSheet, Image, TouchableOpacity, Switch } from "react-native";
import { useState } from "react";
import styles from '../StylesAjustes';
import GradientStatusBar from '../(componentes)/GradientStatusBar';
import { useRouter, Redirect } from 'expo-router';

export default function Ajustes() {
  const [notificacoes, setNotificacoes] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <GradientStatusBar />
      {/* Card Perfil */}
      <View style={styles.card}>
        <TouchableOpacity>
          <Image
          source = {require('../../assets/images/Nick_Nelson.png')}
          style={styles.avatar}
        />
        </TouchableOpacity>
        
        <Text style={styles.name}>Nick Nelson</Text>
      </View>

      {/* Card Preferências */}
      <View style={styles.card}>
        <View style={styles.item}>
          <Text style={styles.text}>Tema do sistema</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
        <TouchableOpacity style={styles.item} onPress={() => router.replace('/Acessibilidade')}> {/* erro */}
          <Text style={styles.text}>Acessibilidade</Text>
        </TouchableOpacity>
        <View style={styles.item}>
          <Text style={styles.text}>Notificações</Text>
          <Switch value={notificacoes} onValueChange={setNotificacoes} />
        </View>
      </View>

      {/* Card Sobre */}
      <View style={styles.card}>
        <TouchableOpacity style={styles.item} onPress={() => router.replace('/TermosDeUso')}>{/* erro */}
          <Text style={styles.text}>Termos de uso</Text>
        </TouchableOpacity>
        <View style={styles.item}>
          <Text style={styles.text}>Versão</Text>
          <Text style={styles.subtext}>1.0.0</Text>
        </View>
        <TouchableOpacity style={styles.item} onPress={() => router.replace('../(telasAuxDeAjustes)/Ajuda')}> {/* erro */}
          <Text style={styles.text}>Ajuda</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
