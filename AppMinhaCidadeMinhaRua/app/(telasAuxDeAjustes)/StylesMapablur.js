import { StyleSheet, Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
  },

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

  // Botão principal (lado direito)
  blurContainer: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    bottom: 90,
    right: 20,
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'android' ? 'rgba(255,255,255,0.25)' : 'transparent',
    backdropFilter: 'blur(10px)', // (iOS) e decorativo
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },

  // Botão de filtro (lado esquerdo)
  blurContainerFilter: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    bottom: 90,
    left: 20,
    overflow: 'hidden',
    backgroundColor: Platform.OS === 'android' ? 'rgba(255,255,255,0.25)' : 'transparent',
    backdropFilter: 'blur(10px)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 10,
  },

  touchableButton: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;