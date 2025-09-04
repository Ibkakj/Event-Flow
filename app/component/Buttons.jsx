import { Pressable, StyleSheet } from "react-native";

function ThemedButton({ style, ...props }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.btn, pressed && styles.pressed, style]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: "#5D688A",
    padding: 15,
    borderRadius: 30,
  },
  pressed: {
    opacity: 0.8,
  },
});
export default ThemedButton;
