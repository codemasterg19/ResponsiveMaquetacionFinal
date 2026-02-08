import {Link, Stack} from "expo-router";
import {View, Text, StyleSheet} from "react-native";

export default function NotFoundScreen() {
  return (
    <>
        <Stack.Screen options={{title: "Not Found"}} />
        <View style={styles.container}>
            <Text style={styles.title}>404 - Not Found</Text>
            <Text style={styles.subtitle}>The requested resource could not be found.</Text>
            <Link href="/" style={styles.link}>Go to Home Page</Link>
        </View>
    </>
  );
}   

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,    
    },
    title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    },
    subtitle: {
    fontSize: 18,
    color: "gray",
    marginBottom: 20,
    textAlign: "center",
    },
    link: {
    fontSize: 18,       
    color: "blue",
    textDecorationLine: "underline",
    },
});