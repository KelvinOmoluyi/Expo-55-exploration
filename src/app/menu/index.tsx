import { LiquidGlassRectangle } from "@/components/liquid-glass-rectangle";
import { GlassView } from "expo-glass-effect";
import { Link } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from "react-native-reanimated";

const SPRING_CONFIG = { damping: 15, stiffness: 150 };
const BOUNCE_CONFIG = { duration: 400, easing: Easing.elastic(0.7) };

export default function MenuScreen() {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const zoomScale = useSharedValue(1);

  const zoomAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: zoomScale.value }],
  }));

  const panGesture = Gesture.Pan()
    .onStart(() => {
      startX.value = translateX.value;
      startY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateX.value = startX.value + event.translationX;
      translateY.value = startY.value + event.translationY;
    })
    .onEnd(() => {
      translateX.value = withSpring(translateX.value, SPRING_CONFIG);
      translateY.value = withSpring(translateY.value, SPRING_CONFIG);
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  return (
    <>
      {/* <Stack.Toolbar>
        <Stack.Toolbar.Button
          icon="photo.on.rectangle"
          onPress={() => Alert.alert("Select", "Select pressed")}
        >
          Select
        </Stack.Toolbar.Button>
        <Stack.Toolbar.Spacer />
        <Stack.Toolbar.Menu icon="ellipsis.circle">
          <Stack.Toolbar.MenuAction
            icon="info.circle"
            onPress={() => Alert.alert("About", "Sahara desert scene")}
          >
            About
          </Stack.Toolbar.MenuAction>
          <Stack.Toolbar.MenuAction
            icon="gearshape"
            onPress={() => Alert.alert("Settings", "Settings pressed")}
          >
            Settings
          </Stack.Toolbar.MenuAction>
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.Button
          icon="plus"
          onPress={() => Alert.alert("Add", "Add pressed")}
        >
          Add
        </Stack.Toolbar.Button>
      </Stack.Toolbar> */}

      <ImageBackground
        source={require("@/assets/images/desert-background.jpg")}
        style={styles.backgroundImage}
      >
        <View style={styles.container}>
          <Text style={styles.text}>Sahara desert</Text>
          <Link href="/menu/example-1" asChild>
            <Pressable
              onPressIn={() => {
                zoomScale.value = withSpring(1.25, {
                  damping: 15,
                  stiffness: 400,
                });
              }}
              onPressOut={() => {
                zoomScale.value = withTiming(1, BOUNCE_CONFIG);
              }}
            >
              <Animated.View style={zoomAnimatedStyle}>
                <Link.AppleZoom>
                  <GlassView
                    glassEffectStyle="clear"
                    tintColor="none"
                    style={styles.zoomButton}
                  >
                    <Text style={styles.zoomButtonText}>Start</Text>
                  </GlassView>
                </Link.AppleZoom>
              </Animated.View>
            </Pressable>
          </Link>
          <GestureDetector gesture={panGesture}>
            <Animated.View style={[styles.glassWrapper, animatedStyle]}>
              <LiquidGlassRectangle />
            </Animated.View>
          </GestureDetector>
        </View>
      </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 60,
    fontWeight: "bold",
    color: "white",
  },
  zoomButton: {
    width: 120,
    height: 50,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  zoomButtonText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "white",
  },
  backgroundImage: {
    flex: 1,
  },
  glassWrapper: {
    alignSelf: "flex-start",
  },
});
