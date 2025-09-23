import { Host, Tex, Button } from '@expo/ui/swift-ui';
import { glassEffect, padding,} from '@expo/ui/swift-ui/modifiers';
import { MeshGradientView } from 'expo-mesh-gradient';
import { View } from 'react-native';
import styles from '../Styles';

export default function telaOcorrencia(){
    return(
        <View style={{ flex: 1 }}>
            <MeshGradientView
              style={{ flex: 1 }}
              columns={3}
             rows={3}
             colors={['red', 'purple', 'indigo', 'orange', 'white', 'blue', 'yellow', 'green', 'cyan']}
             points={[
              [0.0, 0.0],
              [0.5, 0.0],
              [1.0, 0.0],
              [0.0, 0.5],
             [0.5, 0.5],
             [1.0, 0.5],
             [0.0, 1.0],
             [0.5, 1.0],
              [1.0, 1.0],
            ]}
            />

            <Host style={styles.botaoVoltar}>
              <Button 
                modifiers={[
                  padding({
                  all: 15,
                }),
                  glassEffect({
                    glass: {
                      variant: 'clear', interactive: true,shape: 'circle'
                    },
                  }),
                ]}
              color='Oreange' 
              systemImage = "chevron.left"/>
            </Host>
        </View>
    );
}