import React from "react";
import { View, Image, StyleSheet, Dimensions } from "react-native";

export default function HotelPanorama() {
  const { width } = Dimensions.get("window");
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/beach.jpg")}
        style={[styles.image, { width: width * 0.95 }]}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 16,
  },
  image: {
    height: 180,
    borderRadius: 16,
  },
});
