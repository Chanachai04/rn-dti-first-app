import { StyleSheet, Text, View } from "react-native";
export default function About() {
  return (
    <View>
      <Text style={styles.aa}>About</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  aa: {
    color: "pink",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
  },
});
