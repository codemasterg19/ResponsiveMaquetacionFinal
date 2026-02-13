import { View, Text, Image, StyleSheet } from "react-native";

export default function UserCard({ user }: { user: any }) {
  if (!user) return null;
  return (
    <View style={styles.card}>
      {user.photo && (
        <Image source={{ uri: user.photo }} style={styles.photo} />
      )}
      <Text style={styles.email}>{user.email}</Text>
      
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#fff",
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
    margin: 24,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginBottom: 12,
  },
  email: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#202124",
  },
});
