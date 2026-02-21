import ActiveButton from "@/components/buttons/active-button";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const Example1 = () => {
  return (
    <View style={styles.container}>
      <Text>Example1</Text>
      <ActiveButton
        title="Back"
        onPress={() => {
          router.back();
        }}
      />
    </View>
  );
};

export default Example1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#121212",
  },
});
