import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const Imagen9 = () => {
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
    alignItems: "center",
    justifyContent: "center",
    flexDirection:'row'
  },

  box1: {
    width: 100,
    height: 100,
    backgroundColor: "blue",
    borderWidth: 10,
    borderColor: "white",
    position: "relative",
  },
  box2: {
    width: 100,
    height: 100,
    backgroundColor: "purple",
    borderWidth: 10,
    borderColor: "white",
    position: "relative",
    top: 50
  },
  box3: {
    width: 100,
    height: 100,
    backgroundColor: "orange",
    borderWidth: 10,
    borderColor: "white",
    position: "relative",
  },
});
