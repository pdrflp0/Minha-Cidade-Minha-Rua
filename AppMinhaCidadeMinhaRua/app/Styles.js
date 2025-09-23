import { StyleSheet } from 'react-native';

const PretoPrincipal = '#000000';
const VerdeBaseApp ='#48B67F';
const fontePrincipal = 'arial';
const Branco = '#FFFFFF';
const cinzaTextoEBoradas = 'rgba(255, 255, 255, 0.3)';
const cinzapadrao = '#F2F2F2';

const styles = StyleSheet.create({
  ViewPrincipalOcorrenciaStatusAjustes:{
    flex:1,
    backgroundColor: cinzapadrao,
    justifyContent: 'center', // Alinha o conteúdo no centro vertical
    alignItems: 'center', // Alinha o conteúdo no centro horizontal
  },ConteinerPrincipal: {//view pricipal
    flex:1,
    backgroundColor: VerdeBaseApp,
    justifyContent: 'center', // Alinha o conteúdo no centro vertical
    alignItems: 'center', // Alinha o conteúdo no centro horizontal
  },caixaTextoEsenha:{// caixas de texo do login e cadastro
      width: '70%', // Ocupa toda a largura do contentWrapper
      height: 35,
      backgroundColor: Branco,
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,
      color: PretoPrincipal, 
      borderWidth: 1,
      borderColor: cinzaTextoEBoradas,
      fontFamily: fontePrincipal, 
      marginVertical: 10, 
      zIndex: 1, 
      fontWeight: '100',
 },glassView: { //view do vidro ne tela login e cadastro
    position: 'absolute', // ESSENCIAL: para posicioná-lo livremente na tela.
    
      // A MÁGICA ACONTECE AQUI:
      top: '30%',          // Começa a partir da metade da altura da tela.
      bottom: 0,           // Estica até a borda de baixo.
      left: 0,             // Estica até a borda da esquerda.
      right: 0,            // Estica até a borda da direita.

      // Detalhes estéticos para o visual "bottom sheet"
      borderTopLeftRadius: 25,
      borderTopRightRadius: 25,
      overflow: 'hidden',
      alignItems: 'center', // Centraliza o 'contentWrapper' na horizontal
      justifyContent: 'center',
  },glassBackground: {//vidro ne tela login e cadastro
      ...StyleSheet.absoluteFillObject, 
      zIndex: 1, 
  },title: {// tela de login e cadastro
      fontSize: 28,
      fontWeight: 'bold',
      color: PretoPrincipal,
      textAlign: 'center',
      marginBottom: 30, 
      zIndex: 1, 
      fontFamily: fontePrincipal, 
    },botaoCadastroLogin:{//botaoCadastroLogin
      width: '70%', 
      height: 45,
      backgroundColor: PretoPrincipal,
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,
      color: PretoPrincipal, 
      borderWidth: 1,
      borderColor: cinzaTextoEBoradas,
      fontFamily: fontePrincipal, 
      // A MÁGICA DO ESPAÇAMENTO ACONTECE AQUI 👇
      marginVertical: 30, 
      zIndex: 1, 
      justifyContent: "center", // centraliza conteúdo no eixo vertical
      alignItems: "center",
    }, textoCadastroLogin:{// texto do boato cadastr e login
      fontFamily: fontePrincipal,
      color: 'white',
      fontSize: 18,
      fontWeight: '400',
    }, predios: {//imagem predios
      width: 400,
      height: 400,
      zIndex: 0,
      position: 'absolute',
      marginBottom: -110,
    }, imagemLogo: {//imagem logo
      zIndex: 0,
      position: 'absolute',
      width: 130,
      height: 130,
      marginBottom: 500,
      flex:1,
    }, viewLogo: { //view logo
      flex: 1,
      justifyContent: "center", // centraliza verticalmente
      alignItems: "center",     // centraliza horizontalmente
    }, imagemCeara:{
      width: 40,
      height: 55,
      zIndex: 1,
      marginRight: 5,
    }, viewImagemCeara:{
       position: "absolute", // fixa no fundo
      bottom: 15,           // distância da borda inferior
      left: 20,             // distância da borda esquerda
      flexDirection: "row", // deixa imagem e texto lado a lado
      alignItems: "center"
    }, textoImagemCeara:{
      fontSize: 15,
      zIndex: 1,
      fontFamily: fontePrincipal,
      color: PretoPrincipal,
      fontWeight: 'bold',
    },// MAPA
  mapContainer: {
    flex: 1,
    backgroundColor: Branco,
  }, mapPlaceholder: {
    flex: 1,
    backgroundColor: 'blue',//adicionar azulMapa
    justifyContent: 'center',
    alignItems: 'center',
  },
  mapText: {
    fontWeight: 'bold',
    color: Branco,
  },
  floatingButton: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden', 
  },
  // botão de FILTRO
  filterButton: {
    width: 50,
    height: 50,
    borderRadius: 15,
    top: 20,//(StatusBar.currentHeight || 44) + 10, 
    right: 20,
  },
  // botão de ADICIONAR
  addButton: {
    width: 70,
    height: 70,
    borderRadius: 35, 
    bottom: 110, 
    right: 20,
  }, botaoVoltar:{
    position: 'absolute',
    alignItems: "center",
    justifyContent: "center",
    top: 40,
    marginRight: 5,
    left: 35, 
  }
});
export default styles;