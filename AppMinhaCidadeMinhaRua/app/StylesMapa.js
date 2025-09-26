import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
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
  addButtonContainer: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    bottom: 110,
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
    bottom: 110,
    left: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  touchableButton: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;
