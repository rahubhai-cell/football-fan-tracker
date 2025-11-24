import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { signOut } from "firebase/auth";
import { auth } from "../firebaseconfig";

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome, {auth.currentUser?.email}</Text>
      <Button title="View Matches" onPress={() => navigation.navigate("Matches")} />
      <Button title="Profile" onPress={() => navigation.navigate("Profile")} />
      <Button title="Logout" onPress={() => signOut(auth)} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 20, textAlign: "center", marginBottom: 20 },
});
