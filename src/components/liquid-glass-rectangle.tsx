import { GlassView } from "expo-glass-effect";
import { StyleSheet } from "react-native";

/**
 * A 50×120 liquid glass rectangle.
 * Uses iOS native UIVisualEffectView (iOS 26+).
 * Falls back to a regular View on unsupported platforms.
 */
export function LiquidGlassRectangle() {
  return (
    <GlassView
      glassEffectStyle="clear"
      tintColor="none"
      style={styles.rectangle}
    />
  );
}

const styles = StyleSheet.create({
  rectangle: {
    width: 120,
    height: 120,
    borderRadius: 30,
  },
});
