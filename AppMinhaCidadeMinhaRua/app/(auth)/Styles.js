import { StyleSheet } from 'react-native';
const styles = StyleSheet.create({
 ConteinerPrincipal:{//view pricipal
    flex:1,
    backgroundColor: '#48B67F',
    justifyContent: 'center', // Alinha o conteúdo no centro vertical
    alignItems: 'center', // Alinha o conteúdo no centro horizontal
  },caixaTextoEsenha:{// caixas de texo do login e cadastro
      width: '70%', // Ocupa toda a largura do contentWrapper
      height: 35,
      backgroundColor: '#FFFFFF',
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,
      color: '#000000', 
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      fontFamily: 'arial', 
      // A MÁGICA DO ESPAÇAMENTO ACONTECE AQUI 👇
      marginVertical: 10, 
      zIndex: 1, // Fica na camada 1 (acima do vidro)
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
      ...StyleSheet.absoluteFillObject, // Preenche o pai (glassPanel) perfeitamente
      zIndex: 1, // Garante que este é o plano de fundo (camada 0)
  },title: {// tela de login e cadastro
      fontSize: 28,
      fontWeight: 'bold',
      color: '#00000',
      textAlign: 'center',
      marginBottom: 30, 
      zIndex: 1, 
      fontFamily: 'arial', 
    },botaoCadastroLogin:{//botaoCadastroLogin
      width: '70%', // Ocupa toda a largura do contentWrapper
      height: 45,
      backgroundColor: '#000000',
      borderRadius: 10,
      paddingHorizontal: 15,
      fontSize: 15,
      color: '#000000', // <-- AQUI DEIXA O TEXTO DIGITADO BRANCO
      borderWidth: 1,
      borderColor: 'rgba(255, 255, 255, 0.3)',
      fontFamily: 'arial', 
      // A MÁGICA DO ESPAÇAMENTO ACONTECE AQUI 👇
      marginVertical: 30, 
      zIndex: 1, // Fica na camada 1 (acima do vidro)
      justifyContent: "center", // centraliza conteúdo no eixo vertical
      alignItems: "center",
    }, textoCadastroLogin:{// texto do boato cadastr e login
      fontFamily:'arial',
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
      bottom: 10,           // distância da borda inferior
      left: 20,             // distância da borda esquerda
      flexDirection: "row", // deixa imagem e texto lado a lado
      alignItems: "center"
    }, textoImagemCeara:{
      fontSize: 15,
      zIndex: 1,
      fontFamily: 'arial',
      color: '#000000',
      fontWeight: 'bold',
    }

});
export default styles;