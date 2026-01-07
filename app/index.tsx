import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
export default function Index() {
  return (
    <View>
      <Text style={styles.xx}>Welcome to SAU</Text>
      <Text style={styles.yy}>Hello</Text>
      <Link href={"/about"} style={styles.zz}>
        ไปหน้า About
      </Link>
      <Link href={"/contact"} style={styles.zz}>
        ไปหน้า Contact
      </Link>
    </View>
  );
}
const styles = StyleSheet.create({
  xx: {
    color: "red",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
  },
  yy: {
    color: "green",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 30,
  },
  zz: {
    backgroundColor: "orange",
    padding: 5,
    margin: 10,
    borderRadius: 5,
    textAlign: "center",
  },
});
