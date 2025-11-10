import { StyleSheet, StatusBar } from 'react-native';

const styles = StyleSheet.create({
  // MUDANÇA 1: Estilo para o container principal (Mantido)
  container: {
    flex: 1,
    backgroundColor: '#fff', // Cor de fundo de fallback
  },
  // MUDANÇA 2: Estilo para a camada flutuante (Mantido)
  overlayContainer: {
    ...StyleSheet.absoluteFillObject, // Ocupa a tela inteira
  },

  // --- ESTILOS ANTIGOS (REMOVIDOS) ---
  // Os estilos mapPlaceholder, placeholderText, e placeholderSubtext
  // foram removidos pois não são mais necessários.
  
  // Estilos dos botões (Mantidos como estavam)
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
