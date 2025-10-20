
import { StatusBar } from 'react-native-web';
import { View, Text, Image, TouchableOpacity, Switch } from "react-native";
import { useState } from "react";
import styles from '../StylesAjustes';
import GradientStatusBar from '../(componentes)/GradientStatusBar';
import { useRouter, Redirect } from 'expo-router';




export default function Acessibilidade(){
      const [notificacoes, setNotificacoes] = useState(true);
      const [darkMode, setDarkMode] = useState(false);
      const router = useRouter();
return (
    //<View style={styles.container}>
      //  <Text>como vai </Text>
       // <StatusBar style="auto"/>
        
    //</View>
   
<View style={styles.card}>
        <View style={styles.item}>
          <Text style={styles.text}>Reduzir Movimento</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
        
        <View style={styles.item}>
          <Text style={styles.text}>Reduzir transparência</Text>
          <Switch value={notificacoes} onValueChange={setNotificacoes} />
        </View>
        <TouchableOpacity style={styles.item} onPress={() => router.replace('/(tabs)/Ajustes')}>
          <Text style={styles.text}>Voltar</Text>
        </TouchableOpacity>
</View>

    
      
)};

