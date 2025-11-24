import React, { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { auth, db } from "../firebaseconfig";
import { doc, getDoc } from "firebase/firestore";

const dummyMatches = [
  { id: "1", home: "Manchester United", away: "Chelsea", score: "2 - 1", date: "2023-10-01" },
  { id: "2", home: "Barcelona", away: "Real Madrid", score: "1 - 3", date: "2023-10-02" },
  { id: "3", home: "Liverpool", away: "Arsenal", score: "0 - 0", date: "2023-10-03" },
  { id: "4", home: "Manchester United", away: "Liverpool", score: "1 - 2", date: "2023-10-04" },
  { id: "5", home: "Chelsea", away: "Arsenal", score: "3 - 1", date: "2023-10-05" },
  { id: "6", home: "Barcelona", away: "Manchester United", score: "2 - 2", date: "2023-10-06" },
];

export default function MatchesScreen() {
  const [favoriteTeam, setFavoriteTeam] = useState("");
  const [loading, setLoading] = useState(true);

  const loadFavoriteTeam = async () => {
    if (!auth.currentUser) {
      setLoading(false);
      return;
    }
    try {
      const docSnap = await getDoc(doc(db, "users", auth.currentUser.uid));
      if (docSnap.exists()) {
        setFavoriteTeam(docSnap.data().favoriteTeam || "");
      }
    } catch (error) {
      console.error("Error loading favorite team:", error);
    }
    setLoading(false);
  };

  useFocusEffect(
    React.useCallback(() => {
      loadFavoriteTeam();
    }, [])
  );

  const filteredMatches = favoriteTeam
    ? dummyMatches.filter(match => match.home === favoriteTeam || match.away === favoriteTeam)
    : dummyMatches;

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Recent Matches</Text>
      {favoriteTeam ? (
        <Text style={styles.subtitle}>Showing matches for {favoriteTeam}</Text>
      ) : (
        <Text style={styles.subtitle}>Set your favorite team in Profile to see relevant matches</Text>
      )}
      <FlatList
        data={filteredMatches}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.match}>
            <Text>{item.home} vs {item.away}</Text>
            <Text style={styles.score}>{item.score}</Text>
            <Text style={styles.date}>{item.date}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 10, textAlign: "center" },
  subtitle: { fontSize: 16, textAlign: "center", marginBottom: 20, color: "#666" },
  match: { padding: 10, borderBottomWidth: 1, borderColor: "#ccc" },
  score: { fontWeight: "bold" },
  date: { fontSize: 12, color: "#888" },
});
