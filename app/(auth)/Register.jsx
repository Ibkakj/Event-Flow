import { useState } from "react";
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import ThemedButton from "../component/Buttons";

const Register = ({ onNext }) => {
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });

  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1 }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ flex: 1, paddingBottom: 30 }}>
            <Text style={{ fontSize: 30, fontWeight: 600 }}>Registration</Text>
            <View style={{ paddingTop: 20, paddingBottom: 30 }}>
              <View>
                <Text
                  style={{ fontSize: 16, fontWeight: 400, paddingBottom: 5 }}
                >
                  Firstname
                </Text>
                <TextInput
                  placeholder="Firstname"
                  onChangeText={(v) => setForm({ ...form, firstname: v })}
                  style={styles.input}
                />
              </View>
              <View style={{ marginTop: 10 }}>
                <Text
                  style={{ fontSize: 16, fontWeight: 400, paddingBottom: 5 }}
                >
                  Lastname
                </Text>
                <TextInput
                  placeholder="Lastname"
                  onChangeText={(v) => setForm({ ...form, lastname: v })}
                  style={styles.input}
                />
              </View>
              <View style={{ marginTop: 10 }}>
                <Text
                  style={{ fontSize: 16, fontWeight: 400, paddingBottom: 5 }}
                >
                  Email
                </Text>
                <TextInput
                  placeholder="Email"
                  onChangeText={(v) => setForm({ ...form, email: v })}
                  style={styles.input}
                />
              </View>
              <View style={{ marginTop: 10 }}>
                <Text
                  style={{ fontSize: 16, fontWeight: 400, paddingBottom: 5 }}
                >
                  Password
                </Text>
                <TextInput
                  placeholder="Password"
                  secureTextEntry
                  onChangeText={(v) => setForm({ ...form, password: v })}
                  style={styles.input}
                />
              </View>
            </View>
            <ThemedButton onPress={onNext}>
              <Text style={{ textAlign: "center", color: "#FFFFFF" }}>
                continue
              </Text>
            </ThemedButton>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};
export default Register;
const styles = StyleSheet.create({
  input: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e5e5f5ff",
    borderRadius: 5,
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
});
