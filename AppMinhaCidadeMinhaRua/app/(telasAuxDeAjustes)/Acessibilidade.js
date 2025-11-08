
import { StatusBar } from 'react-native-web';
import { View, Text, Image, TouchableOpacity, Switch } from "react-native";
import { useState } from "react";
 HEAD:AppMinhaCidadeMinhaRua/app/Acessibilidade.js
import styles from './StylesAjustes';
import { FontAwesome6 } from '@expo/vector-icons';
import { GlassContainer, GlassView } from 'expo-glass-effect';
import { Slider } from '@miblanchard/react-native-slider';
//import GradientStatusBar from '../componentes/GradientStatusBar';

import styles from '../StylesAjustes';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

import { useRouter, Redirect } from 'expo-router';





export default function Acessibilidade(){
      const [notificacoes, setNotificacoes] = useState(true);
      const [darkMode, setDarkMode] = useState(false);
      const [tamanhoTexto, setTamanhoTexto] = useState(16);
      const router = useRouter();
return (
    //<View style={styles.container}>
      //  <Text>como vai </Text>
       // <StatusBar style="auto"/>
        
    //</View>
  <View style={styles.container}> 
  <GlassView style={styles.headerButtonGlass} glassEffectStyle="regular" isInteractive>
              <TouchableOpacity onPress={() => router.replace('/(tabs)/Ajustes')}>
                 <FontAwesome6 name="xmark" size={20} color="#48B67F" />
              </TouchableOpacity>
          </GlassView>
<View style={styles.card}>
        <View style={styles.item}>
          <Text style={styles.text}>Reduzir Movimento</Text>
          <Switch value={darkMode} onValueChange={setDarkMode} />
        </View>
        
        <View style={styles.item}>
          <Text style={styles.text}>Reduzir transparência</Text>
          <Switch value={notificacoes} onValueChange={setNotificacoes} />
        </View>
       
     <View style={{ marginTop: 16, paddingHorizontal: 0 }}>
  {/* Texto do tamanho do slider */}
  <Text style={[styles.text, { marginBottom: 8 }]}>
    Tamanho do texto: {tamanhoTexto.toFixed(0)}
  </Text>

  {/* Slider */}
  <Slider
    value={tamanhoTexto}
    minimumValue={1}
    maximumValue={30}       // range maior para percorrer toda a barra
    step={1}                // incrementos pequenos
    onValueChange={value => setTamanhoTexto(value[0])}
    minimumTrackTintColor="#48B67F"
    maximumTrackTintColor="#ccc"
    thumbTintColor="#48B67F"
    trackStyle={{ height: 10, borderRadius: 5 }}
    thumbStyle={{ height: 28, width: 28, borderRadius: 14 }}
    style={{ width: '100%', height: 40 }}  // ocupa toda largura do card
  />
</View>
</View>


</View>
    
      
)};

