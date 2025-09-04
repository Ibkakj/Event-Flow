import { useRouter } from "expo-router";
import { useState } from "react";
import { Image, Text, View } from "react-native";
import Register from "../(auth)/Register";
import Verification from "../(auth)/Verification";
import Success from "../(auth)/success";
import eventflow from "../../assets/images/Event Flow.png";

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const router = useRouter();

  // progress text
  const stepTitles = ["Personal", "Verification", "Completed"];

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Image
        source={eventflow}
        style={{
          width: 200,
          height: 150,
          resizeMode: "contain",
        }}
      />
      {/* Progress Indicator */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        {/* Step 1 */}
        <View style={{ flexDirection: "column", alignItems: "center" }}>
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: step >= 1 ? "#8091caff" : "lightgray",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white" }}>1</Text>
          </View>
          <Text
            style={{
              marginTop: 5,
              color: step >= 2 ? "#8091caff" : "lightgray",
            }}
          >
            {stepTitles[0]}
          </Text>
        </View>

        {/* Dashes between step 1 and 2 */}
        <View
          style={{ flex: 1, flexDirection: "row", justifyContent: "center" }}
        >
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={{
                height: 2,
                width: 10,
                marginHorizontal: 2,
                borderRadius: 15,
                marginBottom: 20,
                backgroundColor: step >= 2 ? "#8091caff" : "lightgray",
              }}
            />
          ))}
        </View>

        {/* Step 2 */}
        <View style={{ flexDirection: "column", alignItems: "center" }}>
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: step >= 2 ? "#8091caff" : "lightgray",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white" }}>2</Text>
          </View>
          <Text
            style={{
              marginTop: 5,
              color: step >= 2 ? "#8091caff" : "lightgray",
            }}
          >
            {stepTitles[1]}
          </Text>
        </View>

        {/* Dashes between step 2 and 3 */}
        <View
          style={{ flex: 1, flexDirection: "row", justifyContent: "center" }}
        >
          {[...Array(6)].map((_, i) => (
            <View
              key={i}
              style={{
                height: 2,
                width: 10,
                marginHorizontal: 2,
                marginBottom: 20,
                borderRadius: 15,
                backgroundColor: step >= 3 ? "#8091caff" : "lightgray",
              }}
            />
          ))}
        </View>

        {/* Step 3 */}
        <View style={{ flexDirection: "column", alignItems: "center" }}>
          <View
            style={{
              width: 30,
              height: 30,
              borderRadius: 15,
              backgroundColor: step >= 3 ? "#8091caff" : "lightgray",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text style={{ color: "white" }}>3</Text>
          </View>
          <Text
            style={{
              marginTop: 5,
              color: step >= 3 ? "#8091caff" : "lightgray",
            }}
          >
            {stepTitles[2]}
          </Text>
        </View>
      </View>

      {/* Render the correct component */}

      {step === 1 && <Register onNext={() => setStep(2)} />}
      {step === 2 && <Verification onNext={() => setStep(3)} />}
      {step === 3 && <Success onFinish={() => router.push("/(auth)/Login")} />}
    </View>
  );
};
export default Onboarding;
