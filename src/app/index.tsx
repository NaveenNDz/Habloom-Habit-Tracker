import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello Expo! 👋</Text>

      <Text style={styles.subtitle}>
        My React Native application is working!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#000000",
  },

  subtitle: {
    fontSize: 16,
    color: "#666666",
    marginTop: 10,
  },
});
