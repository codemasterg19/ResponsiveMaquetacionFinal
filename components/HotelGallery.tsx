import React from "react";
import { View, Image, ScrollView, StyleSheet, Dimensions } from "react-native";

const images = [
  require("@/assets/images/imagen1.jpg"),
  require("@/assets/images/imagen1.jpg"),
  require("@/assets/images/imagen1.jpg"),
  require("@/assets/images/imagen1.jpg"),
  require("@/assets/images/imagen1.jpg"),
  require("@/assets/images/imagen1.jpg"),
];

export default function HotelGallery() {
  const { width } = Dimensions.get("window");
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.scroll}>
      {images.map((img, idx) => (
        <Image key={idx} source={img} style={[styles.image, { width: width * 0.7 }]} resizeMode="cover" />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    marginVertical: 16,
  },
  image: {
    height: 180,
    borderRadius: 16,
    marginRight: 16,
  },
});
