import { Stack } from "expo-router";

export default function Rootlayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "INDEX",
          headerTitleAlign: "center",
          headerTitleStyle: {
            color: "white",
          },
          headerStyle: {
            backgroundColor: "gray",
          },
        }}
      />
      <Stack.Screen
        name="about"
        options={{
          title: "ABOUT",
          headerTitleAlign: "center",
          headerTitleStyle: {
            color: "white",
          },
          headerStyle: {
            backgroundColor: "gray",
          },
        }}
      />
      <Stack.Screen
        name="contact"
        options={{
          title: "CONTACT",
          headerTitleAlign: "center",
          headerTitleStyle: {
            color: "white",
          },
          headerStyle: {
            backgroundColor: "gray",
          },
        }}
      />
    </Stack>
  );
}
