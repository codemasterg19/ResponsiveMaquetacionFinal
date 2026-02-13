import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function HotelInfo() {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>Hotel Paraíso Azul</Text>
      <Text style={styles.address}>Av. Costera 123, Playa Bonita</Text>
      <Text style={styles.contact}>Tel: (555) 123-4567</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginVertical: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#1a237e",
  },
  address: {
    fontSize: 16,
    color: "#333",
    marginBottom: 2,
  },
  contact: {
    fontSize: 16,
    color: "#333",
  },
});
