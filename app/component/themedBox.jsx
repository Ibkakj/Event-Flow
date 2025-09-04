import { TextInput, StyleSheet } from "react-native";
import { forwardRef } from "react";
const ThemedBox = forwardRef(({ style, ...props }, ref) => {
  return (
    <TextInput
      ref={ref}
      style={[styles.input, style]}
      keyboardType="number-pad"
      maxLength={1}
      textAlign="center"
      {...props}
    />
  );
});

export default ThemedBox;

const styles = StyleSheet.create({
  input: {
    width: 50,
    height: 50,
    marginHorizontal: 5,
    borderRadius: 10,
    borderWidth: 1,
    color: "#081C15",
    borderColor: "#5D688A",
    fontSize: 18,
  },
});
