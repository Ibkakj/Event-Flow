import { useRef, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import ThemedButton from "../component/Buttons";
import ThemedBox from "../component/themedBox";

const Verification = ({ onNext }) => {
  const [code, setCode] = useState("");
  const [pin, setPin] = useState(["", "", "", ""]);
  const inputRefs = useRef([]); // Keep this

  const handleChange = (text, index) => {
    const cleanText = text.replace(/[^0-9]/g, ""); // allow only digits
    const newPin = [...pin];

    if (cleanText === "") {
      // If text is cleared
      newPin[index] = "";
      setPin(newPin);

      if (index > 0) {
        inputRefs.current[index - 1]?.focus(); // move to previous
      }
    } else {
      newPin[index] = cleanText.slice(-1); // keep only last number
      setPin(newPin);

      if (index < pin.length - 1) {
        inputRefs.current[index + 1]?.focus(); // move to next
      }
    }
  };

  const handleKeyPress = (e, index) => {
    const key = e.nativeEvent.key;

    if ((key === "Backspace" || key === "Delete") && pin[index] === "") {
      if (index > 0) {
        const newPin = [...pin];
        newPin[index - 1] = "";
        setPin(newPin);
        inputRefs.current[index - 1]?.focus();
      }
    }
  };

  return (
    <View>
      <Text style={{ fontSize: 24, fontWeight: 600, paddingBottom: 5 }}>
        Email Verification
      </Text>
      <Text style={{ fontSize: 16, fontWeight: 400, paddingBottom: 5 }}>
        Kindly check your email address or whatsApp for a token code to complete
        your verification
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 20,
          paddingBottom: 20,
        }}
      >
        {pin.map((digit, index) => (
          <ThemedBox
            key={index}
            ref={(ref) => (inputRefs.current[index] = ref)}
            value={digit}
            onChangeText={(text) => handleChange(text, index)}
            onKeyPress={(e) => handleKeyPress(e, index)}
            // autoFocus={index === 0}
          />
        ))}
      </View>

      <ThemedButton onPress={onNext}>
        <Text style={{ textAlign: "center", color: "#FFFFFF" }}>Continue</Text>
      </ThemedButton>
    </View>
  );
};

export default Verification;

const styles = StyleSheet.create({});
