import {
  SafeAreaView,
  StyleSheet,
  Text,
  Image,
  ActivityIndicator,
  View,
} from "react-native";
import { useEffect } from "react";
import { useRouter } from "expo-router";
import eventflow from "../assets/images/Event Flow.png";

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    const timeout = setTimeout(() => {
      router.push("/(auth)/onboarding");
    }, 2000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <SafeAreaView style={{ padding: 20, flex: 1 }}>
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Image
          source={eventflow}
          style={{
            width: 200,
            height: 150,
            resizeMode: "contain",
          }}
        />
        <ActivityIndicator size={20} />
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({});
