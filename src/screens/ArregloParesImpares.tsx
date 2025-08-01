import { Button, Text, TouchableOpacity, View } from "react-native";
import { styles } from "../theme/appTheme";

export const ArregloParesImpares = () => {
  const arreglo: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

  const pares: boolean[] = arreglo.map((num) => num === 2);
  const impares: boolean[] = arreglo.map((num) => num !== 2);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>BIENVENIDO</Text>
      <Text style={styles.text}>
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]
      </Text>
      <Button title='Clasificar' onPress={()=>{pares}}/>
      <Text>{pares}</Text>
      <Text>{impares}</Text>
    </View>
  );
};
