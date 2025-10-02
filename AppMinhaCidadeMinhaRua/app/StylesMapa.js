import { StyleSheet, StatusBar } from 'react-native';

const styles = StyleSheet.create({
  // Manter os estilos do placeholder, já que não estamos usando o mapa real
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#BDE0FE', // Cor de fundo do placeholder
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    marginTop: 15,
    fontSize: 18,
    color: 'rgba(0,0,0,0.5)',
  },
  placeholderSubtext: {
    fontSize: 14,
    color: 'rgba(0,0,0,0.4)',
  },
  
  // Botão Adicionar (Direita) - Agora com o mesmo tamanho do botão de filtro
  addButtonContainer: {
    position: 'absolute',
    width: 55,  // MUDANÇA: Mesmo tamanho do filtro
    height: 55, // MUDANÇA: Mesmo tamanho do filtro
    borderRadius: 27.5, // MUDANÇA: Ajuste do raio para circular
    bottom: 110,
    right: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  
  // Botão Filtro (Esquerda) - Mantido como está
  filterButtonContainer: {
    position: 'absolute',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    bottom: 110,
    left: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  
  // Estilo genérico para o conteúdo clicável dos botões
  touchableButton: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;