import React from "react";
import { ImageBackground, StyleSheet, Text, View } from "react-native";

const menu = () => {
  return (
    <ImageBackground
      source={require("@/assets/images/desert-background.jpg")}
      style={styles.backgroundImage}
    >
      <View style={styles.container}>
        <Text style={styles.text}>menu</Text>
      </View>
    </ImageBackground>
  );
};

export default menu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 20,
    fontWeight: "bold",
  },
  backgroundImage: {
    flex: 1,
  },
});
