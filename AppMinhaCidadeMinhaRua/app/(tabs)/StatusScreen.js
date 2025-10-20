import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Alert } from 'react-native';
import OcorrenciaCard from '../OcorrenciaCard';
import { SafeAreaView } from 'react-native-safe-area-context';
import GradientStatusBar from '../(componentes)/GradientStatusBar';

// Firebase
import { db } from '../firebaseConfig';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';

export default function StatusScreen() {
  const [ocorrencias, setOcorrencias] = useState([]);
  const [loading, setLoading] = useState(true);

  // busca os dados em tempo real no Firestore
  useEffect(() => {
    try {
      const q = query(collection(db, 'ocorrencias'), orderBy('dataEnvio', 'desc'));

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOcorrencias(lista);
        setLoading(false);
      });

      return () => unsubscribe();
    } catch (error) {
      console.error('Erro ao buscar ocorrências:', error);
      Alert.alert('Erro', 'Não foi possível carregar as ocorrências do banco.');
      setLoading(false);
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <GradientStatusBar />
      <View style={styles.container}>
        <Text style={styles.title}>Status das Ocorrências</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#48B67F" style={{ marginTop: 20 }} />
        ) : (
          <FlatList
            data={ocorrencias}
            renderItem={({ item }) => <OcorrenciaCard item={item} />}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            ListEmptyComponent={
              <Text style={{ textAlign: 'center', color: '#999', marginTop: 20 }}>
                Nenhuma ocorrência registrada ainda.
              </Text>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F2F2F2',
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
    paddingBottom: 20,
  },
});
