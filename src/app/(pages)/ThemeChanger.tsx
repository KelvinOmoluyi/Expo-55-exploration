import React from "react";
import { StyleSheet, Text, useColorScheme, View } from "react-native";

const ThemeChanger = () => {
  const isDarkMode = useColorScheme() === "dark";

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? "#272727ff" : "#fff" },
      ]}
    >
      <Text>ThemeChanger</Text>
    </View>
  );
};

export default ThemeChanger;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
