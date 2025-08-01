import React from "react";
import { StyleSheet, Text, View } from "react-native";

export const Imagen5 = () => {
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
    width: 100,

    borderWidth: 10,
    borderColor: "white",
    height: '100%'
  },
  box2: {
    flex: 1,
    backgroundColor: "purple",
    width: 100,
    height: '100%',
    borderWidth: 10,
    borderColor: "white",
    alignSelf: "center",
    position:'absolute'
  },
  box3: {
    flex: 1,
    backgroundColor: "orange",
    width: 100,
    height: '100%',
    borderWidth: 10,
    borderColor: "white",
    bottom: 0,
    right: 0,
    alignSelf: "flex-end",
     position:'absolute'
  },
});
