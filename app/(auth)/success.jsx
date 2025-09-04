import { Image, StyleSheet, Text, View } from "react-native";
import correct from "../../assets/images/correct.png";

import ThemedButton from "../component/Buttons";

const success = ({ onFinish }) => {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ alignItems: "center", marginTop: 30 }}>
        <Image
          source={correct}
          style={{
            width: 200,
            height: 200,
            resizeMode: "contain",
            tintColor: "#8091caff",
          }}
        />
        <Text style={{ fontSize: 24, fontWeight: 600, paddingTop: 20 }}>
          Registration Complete
        </Text>
      </View>
      <View style={{ justifyContent: "flex-end", flex: 1, paddingBottom: 20 }}>
        <ThemedButton onPress={onFinish}>
          <Text style={{ textAlign: "center", color: "#FFFFFF" }}>
            Continue
          </Text>
        </ThemedButton>
      </View>
    </View>
  );
};

export default success;

const styles = StyleSheet.create({});
