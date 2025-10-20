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
  },
  keyboardAvoidingContainer: {
    flex: 1, // Faz o KAV ocupar todo o espaço
    width: '100%',
},ConteinerPrincipal: {
    flex: 1,
    backgroundColor: '#48B67F', // VerdeBaseApp
},caixaTextoEsenha:{// caixas de texo do login e cadastro
      width: '70%', // Ocupa toda a largura do contentWrapper
      height: 35,
      backgroundColor: Branco,
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,//test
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
      top: '35%',          // Começa a partir da metade da altura da tela.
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
      zIndex: 0, 
  },title: {// tela de login e cadastro
      fontSize: 28,
      fontWeight: 'bold',
      color: PretoPrincipal,
      textAlign: 'center',
      marginBottom: 30, 
      zIndex: 1, 
      fontFamily: fontePrincipal, 
    },EntrarVidro: {
    width: '70%',
    height: 50,
    backgroundColor: PretoPrincipal,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    zIndex: 2,
    marginBottom: 50,

  },
    botaoCadastroLogin:{//botaoCadastroLogin
      width: '100%', 
      height: 45,
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,
      borderColor: cinzaTextoEBoradas,
      fontFamily: fontePrincipal, 
      zIndex: 1, 
      justifyContent: "center", 
      alignItems: "center",
      marginBottom: 1
    }, textoCadastroLogin:{// texto do boato cadastr e login
      fontFamily: fontePrincipal,
      color: 'white',
      fontSize: 18,
      fontWeight: '400',
    }, predios: {
    width: '110%', // Um pouco maior que a tela para preencher
    height: 400,
    position: 'absolute',
    bottom: 0, // Fixa a imagem no fundo do glassView
    zIndex: 0,
    resizeMode: 'contain',
}, imagemLogo: {//imagem logo
      zIndex: 0,
      position: 'absolute',
      width: 130,
      height: 130,
      marginBottom: 500,
      flex:1,
    },viewLogo: {
    position: 'absolute',
    top: '15%', // Posiciona o logo a 15% do topo
    width: '100%',
    alignItems: 'center',
    zIndex: 0,
}, imagemCeara:{
      width: 150,
      height: 49,
      zIndex: 1,
      marginRight: 5,
    }, viewImagemCeara:{
       position: "absolute", // fixa no fundo
      bottom: 20,           // distância da borda inferior
      left: 20,  
      width: '100%',           
      alignItems: "flex-start",
    }, textoImagemCeara:{
      fontSize: 8,
      zIndex: 1,
      fontFamily: 'Kanit',
      fontWeight: 'bold',
      color: '#333',
      marginBottom:8,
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
    paddingTop:'15%',
    paddingHorizontal: 15,
  },conteinerPrincipalOcorrencia: {
    flex: 1,
    backgroundColor: '#F2F2F2', // Fundo cinza claro
  }, coaixaDeTextoOcorrencia:{
    width: 300, // Ocupa toda a largura do contentWrapper
    height: 30,
    backgroundColor: Branco,
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 15,
    color: PretoPrincipal, 
    borderWidth: 1,
    borderColor: cinzaTextoEBoradas,
    fontFamily: fontePrincipal, 

    fontWeight: '100',
  }, viewOcorrenciaCima:{
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
      // top: '10%',          // Começa a partir da metade da altura da tela.
      // bottom: 0,           // Estica até a borda de baixo.
      // left: 0,             // Estica até a borda da esquerda.
      // right: 0, 
      // alignItems: 'center', // Centraliza o 'contentWrapper' na horizontal
      // justifyContent: 'center',
      // gap: 20, // Espaçamento entre os itens
      // zIndex: 1,
  },menusOcorrencia:{
    width: '80%', // Ocupa toda a largura do contentWrapper
    height: 35,
    backgroundColor: Branco,
    borderRadius: 20,
    paddingHorizontal: 15,
    fontSize: 15,
    gap: 20, // Espaçamento entre os itens
  },textoOcorrenciaDescricao:{
    fontSize: 18,
    fontWeight: 'bold',
    color: PretoPrincipal,
     width: 100, // Ocupa toda a largura do contentWrapper
    height: 100,
    borderWidth: 1,
  },tituloTelaOcorrencia:{

    top: 120, // Posição abaixo do botão de voltar
    left: 25,
  }, link_esqueceusenha: {
    zIndex: 2,
}, botaoEsqueceuSenha:{ 
      marginVertical: 10,
      padding: 10, 
      zIndex: 1, 
}, textEsqueceuSenha:{
      color: PretoPrincipal, 
      fontSize: 15,
      fontFamily: fontePrincipal,
      textDecorationLine: 'underline',
      fontWeight: '100',//teste
}, textnaopossuiconta:{
      color: PretoPrincipal, 
      fontSize: 15,
      fontFamily: fontePrincipal,
      textDecorationLine: 'underline',
      fontWeight: '100',//teste
}, botaonaopossuiconta:{ 
      marginVertical: 5,
      zIndex: 1, 
      padding: 10, 
},

});
export default styles;