import React, { useState, useEffect } from "react";
import { View, TextInput, Button, Text, StyleSheet } from "react-native";
import { auth, db } from "../firebaseconfig";
import { doc, setDoc, getDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const [team, setTeam] = useState("");
  const [message, setMessage] = useState("");

  const saveFavoriteTeam = async () => {
    if (!auth.currentUser) return;
    try {
      await setDoc(doc(db, "users", auth.currentUser.uid), { favoriteTeam: team }, { merge: true });
      setMessage("Favorite team saved!");
    } catch (error) {
      console.error("Error saving favorite team:", error);
      setMessage("Error saving favorite team. Please try again.");
    }
  };

  const loadFavoriteTeam = async () => {
    if (!auth.currentUser) return;
    try {
      const docSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (docSnap.exists()) setTeam(docSnap.data().favoriteTeam || "");
    } catch (error) {
      console.error("Error loading favorite team:", error);
    }
  };

  useEffect(() => {
    loadFavoriteTeam();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Favorite Team</Text>
      <TextInput
        placeholder="Enter your favorite team"
        value={team}
        onChangeText={setTeam}
        style={styles.input}
      />
      <Button title="Save" onPress={saveFavoriteTeam} />
      {message ? <Text style={{ color: "green", marginTop: 10 }}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", marginBottom: 10, padding: 10, borderRadius: 5 },
  title: { fontSize: 20, textAlign: "center", marginBottom: 10 },
});
