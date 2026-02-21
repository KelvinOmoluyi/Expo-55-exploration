import { GlassView } from "expo-glass-effect";
import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withSpring,
    withTiming,
} from "react-native-reanimated";

type Props = {
  title: string;
  onPress: () => void;
};

const BOUNCE_CONFIG = { duration: 400, easing: Easing.elastic(0.7) };

const ActiveButton = ({ title, onPress }: Props) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withSpring(1.25, { damping: 15, stiffness: 400 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, BOUNCE_CONFIG);
      }}
    >
      <Animated.View style={animatedStyle}>
        <GlassView
          glassEffectStyle="clear"
          tintColor="none"
          style={styles.rectangle}
        >
          <Text style={styles.text}>{title}</Text>
        </GlassView>
      </Animated.View>
    </Pressable>
  );
};

export default ActiveButton;

const styles = StyleSheet.create({
  rectangle: {
    width: 120,
    height: 50,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
});
