import { useEffect, useState } from "react";
import { Animated, Keyboard } from "react-native";

const KeyboardShift = ({ children }) => {
  const [shift] = useState(new Animated.Value(0));

  useEffect(() => {
    const keyboardDidShow = Keyboard.addListener("keyboardDidShow", (e) => {
      Animated.timing(shift, {
        toValue: -e.endCoordinates.height / 2,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });

    const keyboardDidHide = Keyboard.addListener("keyboardDidHide", () => {
      Animated.timing(shift, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    });

    return () => {
      keyboardDidShow.remove();
      keyboardDidHide.remove();
    };
  }, [shift]);

  return (
    <Animated.View
      style={{
        flex: 1,
        transform: [{ translateY: shift }],
      }}
    >
      {children}
    </Animated.View>
  );
};

export default KeyboardShift;
