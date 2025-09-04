import { StyleSheet, Text, View, StatusBar } from "react-native";
import { Stack } from "expo-router";
import React from "react";

const Authlayout = () => {
  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
    </>
  );
};

export default Authlayout;

const styles = StyleSheet.create({});
