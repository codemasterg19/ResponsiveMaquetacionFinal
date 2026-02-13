import React from "react";
import { View, Image, StyleSheet } from "react-native";

export default function HotelLogoCard() {
  return (
    <View style={styles.card}>
      <Image source={require("@/assets/icon.png")} style={styles.logo} resizeMode="contain" />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 24,
    marginVertical: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  logo: {
    width: 90,
    height: 90,
  },
});
