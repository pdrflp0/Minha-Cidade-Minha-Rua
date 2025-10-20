import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

// O componente recebe um 'item' (uma ocorrência) como propriedade
export default function OcorrenciaCard({ item }) {
  // Define o estilo de cor conforme o status
  let statusStyle = styles.statusAberto;
  if (item.status?.toLowerCase() === 'concluído' || item.status?.toLowerCase() === 'concluido') {
    statusStyle = styles.statusConcluido;
  } else if (item.status?.toLowerCase() === 'em andamento') {
    statusStyle = styles.statusAndamento;
  }

  // Formata a data (usa dataEnvio do Firebase)
  const dataFormatada = item.dataEnvio
    ? new Date(item.dataEnvio).toLocaleDateString('pt-BR')
    : '';

  return (
    <View style={styles.cardContainer}>
      {/* Container para a imagem do mapa (placeholder) */}
      <View style={styles.mapPlaceholder}>
        {/* Aqui poderias colocar um componente de mapa real no futuro */}
      </View>

      {/* Container para as informações de texto */}
      <View style={styles.infoContainer}>
        <Text style={styles.endereco}>{item.endereco}</Text>
        <Text style={styles.tipo}>{item.tipo}</Text>
        {/* Exibe a data formatada vinda do Firestore */}
        <Text style={styles.data}>{dataFormatada}</Text>
      </View>

      {/* Container para o status */}
      <View style={styles.statusContainer}>
        <Text style={[styles.status, statusStyle]}>
          {item.status || 'Aberto'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#FFFFFF', // Fundo branco do cartão
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    flexDirection: 'row', // Alinha os itens horizontalmente
    alignItems: 'center', // Alinha os itens verticalmente ao centro
    // Sombra subtil para iOS (efeito de elevação)
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    // Sombra para Android
    elevation: 5,
  },
  mapPlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#EAEAEA', // Cor do placeholder do mapa
    borderRadius: 10,
    marginRight: 16,
  },
  infoContainer: {
    flex: 1, // Faz este container ocupar o espaço restante
  },
  endereco: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  tipo: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  data: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
  },
  statusContainer: {
    marginLeft: 16,
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  statusAberto: {
    color: '#E53935', // Vermelho para "Aberto"
  },
  statusConcluido: {
    color: '#43A047', // Verde para "Concluído"
  },
});
