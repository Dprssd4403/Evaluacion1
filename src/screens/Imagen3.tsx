import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const Imagen3 = () => {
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
    justifyContent: "center",
    alignItems: "flex-start",
  },
  box1: {
    backgroundColor: "blue",
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: "white",
    top: 0,
    right: 0,
    position: "relative",
    alignSelf: 'flex-end'
  },
  box2: {
    backgroundColor: "purple",
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: "white",
    position: "relative",
  },
  box3: {
    backgroundColor: "orange",
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: "white",
    bottom: 0,
    right: 0,
    alignSelf: 'center'
  },
});
