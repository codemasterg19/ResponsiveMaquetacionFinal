import React, { useRef } from "react";
import { View, Image, StyleSheet, useWindowDimensions, Animated, ScrollView } from "react-native";
import ParallaxHeader from "@/components/ParallaxHeader";

export default function HomeTab() {
  const { width, height } = useWindowDimensions();
  const scrollY = useRef(new Animated.Value(0)).current;
  return (
    <Animated.ScrollView
      contentContainerStyle={{ minHeight: height, justifyContent: 'flex-start', alignItems: 'center', backgroundColor: '#fff' }}
      scrollEventThrottle={16}
      onScroll={Animated.event(
        [{ nativeEvent: { contentOffset: { y: scrollY } } }],
        { useNativeDriver: false }
      )}
    >
      <ParallaxHeader
        scrollY={scrollY}
        backgroundImage={require("@/assets/images/beach.jpg")}
        title="Bienvenido al Hotel"
      />
      <Image
        source={require("@/assets/images/logo-card1.jpg")}
        style={{ width: width > 600 ? 400 : width * 0.5, height: width > 600 ? 400 : width * 0.5, borderRadius: 20, marginTop: 24, marginBottom: 24 }}
        resizeMode="contain"
      />
    </Animated.ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  logoContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  logo: { borderRadius: 20 },
});
