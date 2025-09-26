import { useState } from "react";
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from "react-native";

export default function Ajustes() {
  const [darkMode, setDarkMode] = useState(false);
  const [notificacoes, setNotificacoes] = useState(true);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.sectionTitle}>Conta</Text>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.text}>Editar Perfil</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.text}>Trocar Senha</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Preferências</Text>
      <View style={styles.item}>
        <Text style={styles.text}>Tema Escuro</Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>
      <View style={styles.item}>
        <Text style={styles.text}>Idioma</Text>
        <Text style={styles.option}>Português</Text>
      </View>

      <Text style={styles.sectionTitle}>Notificações</Text>
      <View style={styles.item}>
        <Text style={styles.text}>Ativar Notificações</Text>
        <Switch value={notificacoes} onValueChange={setNotificacoes} />
      </View>

      <Text style={styles.sectionTitle}>Sobre</Text>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.text}>Política de Privacidade</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.item}>
        <Text style={styles.text}>Versão 1.0.0</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}