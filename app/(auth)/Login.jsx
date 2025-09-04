import { FontAwesome5 } from "@expo/vector-icons";
import { Link, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Image,
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import eventflow from "../../assets/images/Event Flow.png";

// components

import ThemedButton from "../component/Buttons";
import KeyboardShift from "../component/keyboard";

const Personal = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();
  const handleSubmit = () => {
    router.push("/(dashboard)/home");
  };

  return (
    <KeyboardShift>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={{
            flex: 1,
            paddingHorizontal: 20,
            paddingTop: 100,
            paddingBottom: 20,
            margin: 0,
          }}
        >
          <StatusBar style="auto" />

          {/* Logo and Title */}
          <View>
            <Image
              source={eventflow}
              style={{
                width: 200,
                height: 150,
                resizeMode: "contain",
                alignSelf: "center",
              }}
            />
            <Text style={{ paddingTop: 20, fontWeight: 700, fontSize: 24 }}>
              Welcome
            </Text>
          </View>

          {/* Input Fields */}
          <View style={{ flex: 1, paddingTop: 10 }}>
            <Text style={{ paddingBottom: 9, fontWeight: 400, fontSize: 16 }}>
              Username
            </Text>
            <TextInput
              placeholder="Enter your Username"
              placeholderTextColor="#8e8a8aff"
              keyboardType="email-address"
              onChangeText={setEmail}
              value={email}
              style={styles.input}
            />

            <Text
              style={{
                paddingBottom: 9,
                paddingTop: 25,
                fontWeight: 400,
                fontSize: 16,
              }}
            >
              Password
            </Text>
            <TextInput
              placeholder="***********"
              placeholderTextColor="#8e8a8aff"
              secureTextEntry={!showPassword}
              onChangeText={setPassword}
              value={password}
              style={styles.input}
              rightIcon={
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <FontAwesome5
                    name={showPassword ? "eye" : "eye-slash"}
                    size={20}
                    color="lightgray"
                  />
                </TouchableOpacity>
              }
            />
            <Link
              href="/(auth)/ForgotPassword/enterEmail"
              style={{ marginTop: 19 }}
            >
              <Text
                style={{ textAlign: "right", fontWeight: 400, fontSize: 16 }}
              >
                Forgot Password?
              </Text>
            </Link>
          </View>

          {/* Button and Link */}
          <View style={styles.buttonContainer}>
            <ThemedButton onPress={handleSubmit}>
              <Text
                // weight={600}
                // fontSize={16}
                style={{
                  textAlign: "center",
                  color: "white",
                  fontWeight: 400,
                  fontSize: 16,
                }}
              >
                Login
              </Text>
            </ThemedButton>
            <Link href="/(auth)/onboarding" style={{ marginTop: 19 }}>
              <Text
                style={{ textAlign: "center", fontWeight: 400, fontSize: 16 }}
              >
                Sign up
              </Text>
            </Link>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardShift>
  );
};

export default Personal;

const styles = StyleSheet.create({
  img: {
    resizeMode: "contain",
    width: 145,
    height: 40,
  },
  buttonContainer: {
    flex: 1,
    justifyContent: "flex-end",
    paddingBottom: 30,
  },
  input: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e5e5f5ff",
    borderRadius: 5,
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 15,
  },
});
