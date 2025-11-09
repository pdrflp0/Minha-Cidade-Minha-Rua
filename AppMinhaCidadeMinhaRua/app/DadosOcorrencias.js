import React, { useEffect, useState } from "react";
import { View, FlatList, StyleSheet, ActivityIndicator, Alert, } from "react-native";
import { Text, Host, VStack, HStack, Button } from "@expo/ui/swift-ui";
import { useRouter } from "expo-router";
import { db } from "./firebaseConfig"; // Importa o Firestore
import { glassEffect, padding, background, cornerRadius, frame } from "@expo/ui/swift-ui/modifiers";
import { startAutoSync } from './(offline)/OflineSync'; 

export default function DadosOcorrencias() {
  const [ocorrencias, setOcorrencias] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    startAutoSync();
    // Escuta as mudanças em tempo real no Firestore
    const unsubscribe = db.collection("ocorrencias").orderBy("dataEnvio", "desc").onSnapshot(
      (snapshot) => {
        const lista = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOcorrencias(lista);
        setLoading(false);
      },
      (error) => {
        console.error("Erro ao buscar ocorrências:", error);
        Alert.alert("Erro", "Não foi possível carregar as ocorrências.");
        setLoading(false);
      }
    );

    // Cancela a escuta ao desmontar o componente
    return () => unsubscribe();
  }, []);

  const renderItem = ({ item }) => (
    <Host
      modifiers={[
        background("#ffffffcc"),
        cornerRadius(20),
        padding({ all: 15 }),
        frame({ width: 340 }),
        glassEffect({
          glass: { variant: "clear", interactive: false, shape: "roundedRectangle" },
        }),
      ]}
      style={styles.card}
    >
      <VStack spacing={5}>
        <Text size={16} weight="bold">{item.tipo}</Text>
        <Text size={14}>📍 {item.endereco}</Text>
        <Text size={14}>🕓 {item.tempo}</Text>
        <Text size={14}>📝 {item.descricao}</Text>
        <Text size={12} color="gray">
          Enviado em: {new Date(item.dataEnvio).toLocaleString("pt-BR")}
        </Text>
      </VStack>
    </Host>
  );

  if (loading) {
    return (
      <View style={styles.containerLoading}>
        <ActivityIndicator size="large" color="#48B67F" />
        <Text>Carregando ocorrências...</Text>
      </View>
    );
  }

  return (
    <View style={styles.containerPrincipal}>
      {/* Cabeçalho */}
      <Host style={styles.header}>
        <HStack spacing={15} alignment="center">
          <Button
            systemImage="arrow.left"
            onPress={() => router.replace("/(tabs)")}
            modifiers={[
              glassEffect({ glass: { variant: "clear", interactive: true, shape: "circle" } }),
              padding({ all: 10 }),
            ]}
          />
          <Text size={18} weight="semibold">
            Ocorrências Registradas
          </Text>
        </HStack>
      </Host>

      {/* Lista de Ocorrências */}
      {ocorrencias.length > 0 ? (
        <FlatList
          data={ocorrencias}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.lista}
        />
      ) : (
        <View style={styles.containerVazio}>
          <Text size={16}>Nenhuma ocorrência registrada ainda.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  containerPrincipal: {
    flex: 1,
    alignItems: "center",
    justifyContent: "flex-start",
    backgroundColor: "#f0f0f0",
    paddingTop: 40,
  },
  header: {
    marginBottom: 20,
  },
  lista: {
    paddingBottom: 100,
    alignItems: "center",
    gap: 10,
  },
  card: {
    marginVertical: 8,
  },
  containerLoading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  containerVazio: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
