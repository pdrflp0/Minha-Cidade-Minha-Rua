import { StyleSheet, StatusBar } from 'react-native';

const styles = StyleSheet.create({
  // MUDANÇA 1: Adicionado um container principal para a tela.
  container: {
    flex: 1,
    backgroundColor: '#fff', // Cor de fundo de fallback
  },
  // MUDANÇA 2: Adicionado um estilo para o WebView preencher a tela.
overlayContainer: {
    ...StyleSheet.absoluteFillObject, // Ocupa a tela inteira
    // justifyContent e alignItems não são necessários aqui
    // pois os botões são posicionados absolutamente.
  },

  // --- SEUS ESTILOS EXISTENTES (Mantidos) ---
  // Obs: Os estilos abaixo não são mais usados pela tela do mapa, 
  // mas foram mantidos conforme solicitado.
  mapPlaceholder: {
    flex: 1,
    backgroundColor: '#BDE0FE',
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
  
  // Estilos dos botões (mantidos como estão)
  addButtonContainer: {
    position: 'absolute',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    bottom: 95,
    right: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  filterButtonContainer: {
    position: 'absolute',
    width: 55,
    height: 55,
    borderRadius: 27.5,
    bottom: 95,
    left: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  buttonVisuals: {
  width: '100%',
  height: '100%',
  borderRadius: 27.5,
  overflow: 'hidden',
},
  touchableButton: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;