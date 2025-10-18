import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import OcorrenciaCard from '../OcorrenciaCard'; // Importa o nosso cartão
import { ocorrencias } from '../DadosOcorrencias'; // Importa os nossos dados
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientStatusBar from '../componentes/GradientStatusBar';

export default function StatusScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientStatusBar />
      <View style={styles.container}>
        <Text style={styles.title}>Status das Ocorrências</Text>
        
        {/* FlatList é a melhor forma de renderizar listas. É super performática! */}
        <FlatList
          data={ocorrencias} // Os dados que a lista vai usar
          renderItem={({ item }) => <OcorrenciaCard item={item} />} // Como renderizar cada item
          keyExtractor={(item) => item.id} // Um ID único para cada item
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F2', // Cor de fundo do ecrã
  },
  container: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  listContent: {
    paddingBottom: 20, // Espaçamento no final da lista
  },
});
