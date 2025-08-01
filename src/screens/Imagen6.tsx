import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const Imagen6 = () => {
  return (
    <View style={styles1.container}>
      <Text style={styles1.box1}>Caja 1</Text>
      <Text style={styles1.box2}>Caja 2</Text>
      <Text style={styles1.box3}>Caja 3</Text>
    </View>
  );
};
const styles1 = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#83AAD6",
  },
  box1: {
    flex: 1,
    backgroundColor: "blue",
    borderWidth: 10,
    borderColor: "white",
    height: '100%'
  },
  box2: {
    flex: 2,
    backgroundColor: "purple",
    borderWidth: 10,
    borderColor: "white",
  },
  box3: {
    flex: 3,
    backgroundColor: "orange",
    borderWidth: 10,
    borderColor: "white",



  },
});
