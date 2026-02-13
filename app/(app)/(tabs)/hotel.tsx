import React, { useRef } from "react";
import { View, Text, Image, StyleSheet, useWindowDimensions, Animated, ScrollView } from "react-native";
import ParallaxHeader from "@/components/ParallaxHeader";

const images = [
  require("@/assets/images/dormitorio.jpg"),
  require("@/assets/images/balcon-piscina.jpg"),
  require("@/assets/images/spa.jpg"),
  require("@/assets/images/spa2.jpg"),
  require("@/assets/images/spa3.jpg"),
  require("@/assets/images/spa4.jpg"),
];

export default function HotelTab() {
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const scrollY = useRef(new Animated.Value(0)).current;
  const headerMax = isLandscape ? 120 : 250;
  const headerMin = isLandscape ? 60 : 120;
  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <ParallaxHeader
        scrollY={scrollY}
        backgroundImage={require("@/assets/images/beach.jpg")}
        title="Hotel Paraíso Azul"
        maxHeight={headerMax}
        minHeight={headerMin}
      />
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingTop: headerMax, paddingBottom: 24 }}
        scrollEventThrottle={16}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      >
        <View style={styles.card}>
          <Image source={require("@/assets/images/logo-card1.jpg")} style={styles.logo} />
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.hotelName}>Hotel Paraíso Azul</Text>
          <Text style={styles.info}>Dirección: Calle Playa 123</Text>
          <Text style={styles.info}>Tel: 555-123-4567</Text>
          <Text style={styles.info}>Email: contacto@paraisoazul.com</Text>
        </View>
        <View style={{paddingHorizontal: 16}}>
          <Image
            source={require("@/assets/images/foto-panoramica.jpg")}
            style={styles.pano}
            resizeMode="cover"
          />
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.galleryScroll, { paddingHorizontal: 16 }]}
        >
          {images.map((img, idx) => (
            <Image key={idx} source={img} style={styles.galleryImg} />
          ))}
        </ScrollView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: "center", marginTop: -40 },
  logo: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, borderColor: "#3498db" },
  infoCard: { backgroundColor: "#fff", margin: 16, borderRadius: 12, padding: 16, alignItems: "center" },
  hotelName: { fontSize: 22, fontWeight: "bold", color: "#2c3e50", marginBottom: 4 },
  info: { fontSize: 16, color: "#7f8c8d" },
  pano: { width: "100%", height: 180, marginVertical: 16, borderRadius: 12 },
  galleryScroll: { marginVertical: 12, paddingLeft: 12 },
  galleryImg: { width: 120, height: 90, borderRadius: 10, marginRight: 10 },
});
