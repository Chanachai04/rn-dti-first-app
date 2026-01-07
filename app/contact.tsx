import { StyleSheet, Text, View } from "react-native";
export default function Contact() {
  return (
    <View>
      <Text style={styles.aa}>Contact</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  aa: {
    color: "blue",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
  },
});
