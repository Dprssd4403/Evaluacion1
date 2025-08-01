//Componente React Native
//rafc + tab o enter

import React from "react";
import { SafeAreaView, Text, View } from "react-native";
import { ArregloParesImpares } from "./src/screens/ArregloParesImpares";
import { Imagen1 } from "./src/screens/Imagen1";
import { Imagen2 } from "./src/screens/Imagen2";
import { Imagen3 } from "./src/screens/Imagen3";
import { Imagen4 } from "./src/screens/Imagen4";
import { Imagen5 } from "./src/screens/Imagen5";
import { Imagen6 } from "./src/screens/Imagen6";
import { Imagen7 } from "./src/screens/Imagen7";
import { Imagen8 } from "./src/screens/Imagen8";
import { Imagen9 } from "./src/screens/Imagen9";

const App = () => {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <ArregloParesImpares/> */}
       {/* <Imagen1 /> */}
      {/* <Imagen2 /> */}
      {/* <Imagen3/> */}
      {/* <Imagen4/> */}
      {/* <Imagen5/> */}
      {/* <Imagen6/> */}
      {/* <Imagen7/> */}
      {/* <Imagen8/> */}
      <Imagen9/>
    </SafeAreaView>
  );
};

export default App;
