import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, Switch } from "react-native";
import { useState } from "react";
import styles from '../StylesAjustes';
import { FontAwesome6 } from '@expo/vector-icons';
import GradientStatusBar from '../(componentes)/GradientStatusBar';
import { useRouter, Redirect } from 'expo-router';
import { GlassView } from 'expo-glass-effect';

export default function Ajustes() {
  const [notificacoes, setNotificacoes] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const router = useRouter();
  const [nome, setNome] = useState("Nick Nelson");

  return (
    <View style={styles.container}>
        <GlassView style={[styles.headerButtonGlass,{top: 20, right: -5}]} glassEffectStyle="regular" pointerEvents="box-none">
              <TouchableOpacity onPress={() => router.replace('/(tabs)/Ajustes')}>
                 <FontAwesome6 name="xmark" size={50} color="#48B67F" />
              </TouchableOpacity>
          </GlassView>
      <GradientStatusBar />
      {/* Card Perfil */}
      <View style={styles.card}>
        <TouchableOpacity onPress={() => router.replace('/AjustesConta')}>
          <Image
          source = {require('../../assets/images/Nick_Nelson.png')}
          style={styles.avatar}
          
        />
        </TouchableOpacity>
        
        <Text style={styles.name}>{nome}</Text>
      

      {/* Card Preferências */}
      
        <View style={styles.item}>
          <TextInput style={styles.caixaTextoEsenha} placeholder="Alterar nome" value={nome}                // <-- o valor atual vem do estado
            onChangeText={setNome}   />
          
        </View>
        <View style={styles.item}>
        <TextInput style={styles.caixaTextoEsenha} placeholder="Digite seu email pra alterar a senha " />
          </View>
        <View>
        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.text}>Notificações</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 15 }} /> 
        <View>
        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.text}>Notificações</Text>
          </TouchableOpacity>
        </View>
        <View style={{ height: 15 }} /> 
        <View>
        <TouchableOpacity style={styles.botaoCadastroLogin} onPress={() => router.push('/(tabs)')}>
          <Text style={styles.text}>Notificações</Text>
          </TouchableOpacity>
        </View>
      

      
      
        
      </View>
    </View>
  );
}
