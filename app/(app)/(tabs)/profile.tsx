
import React, { useEffect, useState } from "react";
import { View, Text, Image, StyleSheet, Pressable, Alert, useWindowDimensions, ScrollView } from "react-native";
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

export default function ProfileTab() {
  const [user, setUser] = useState<any>(null);
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  useEffect(() => {
    AsyncStorage.getItem("userInfo").then((data) => {
      if (data) {
        const parsed = JSON.parse(data);
        setUser(parsed?.user ?? parsed?.data?.user ?? null);
      }
    });
  }, []);

  const handleSignOut = async () => {
    try {
      await GoogleSignin.signOut();
      await AsyncStorage.removeItem("userInfo");
      Alert.alert("Google Sign-In", "Sesión cerrada");
      router.replace("/");
    } catch (error) {
      Alert.alert("Google Sign-In", "No se pudo cerrar sesión");
    }
  };

  if (!user) return <Text style={{ marginTop: 40, textAlign: "center" }}>Cargando perfil...</Text>;

  return (
    <ScrollView
      contentContainerStyle={{
        minHeight: height,
        justifyContent: isLandscape ? 'center' : 'center', // centrado vertical en portrait
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#f5f5f5',
        flexDirection: isLandscape ? 'row' : 'column',
      }}
    >
      {user.photo && (
        <Image
          source={{ uri: user.photo }}
          style={{
            width: isLandscape ? height * 0.35 : width * 0.4,
            height: isLandscape ? height * 0.35 : width * 0.4,
            borderRadius: 100,
            marginBottom: isLandscape ? 0 : 16,
            marginRight: isLandscape ? 32 : 0,
            borderWidth: 2,
            borderColor: '#3498db',
          }}
        />
      )}
      <View style={{ alignItems: isLandscape ? 'flex-start' : 'center', justifyContent: 'center' }}>
        <Text style={styles.name}>{user.email}</Text>
        <Pressable style={[styles.loginButton, { marginTop: 24, alignSelf: isLandscape ? 'flex-start' : 'center' }]} onPress={handleSignOut}>
          <Text style={styles.loginButtonText}>Cerrar sesión</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#f5f5f5" },
  photo: { borderRadius: 100, marginBottom: 16, borderWidth: 2, borderColor: "#3498db" },
  name: { fontSize: 22, fontWeight: "bold", color: "#2c3e50", marginBottom: 4 },
  email: { fontSize: 16, color: "#7f8c8d", marginBottom: 8 },
  loginButton: {
    backgroundColor: "#4285F4",
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 24,
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
    marginLeft: 8,
  },
});
