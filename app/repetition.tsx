import { Button, Text } from "@rneui/themed";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { StyleSheet, View } from "react-native";

export default function RepetitionExercise() {
  const router = useRouter();
  const { name, suggested } = useLocalSearchParams();

  const [count, setCount] = useState(0);

  function goToSuggested() {
    if (!suggested) return;

    // simple logic: alternate between repetition and duration
    if (suggested === "Plank") {
      router.push({
        pathname: "/duration",
        params: { name: suggested },
      });
    } else {
      router.push({
        pathname: "/repetition",
        params: { name: suggested },
      });
    }
  }

  return (
    <View style={styles.container}>
      <Text h3>{name}</Text>
      <Text style={styles.count}>Count: {count}</Text>

      <Button
        title="Increase Count"
        buttonStyle={{ backgroundColor: "#2563eb" }}
        onPress={() => setCount(count + 1)}
        containerStyle={styles.button}
      />

      <Button
        title="Reset"
        buttonStyle={{ backgroundColor: "#6b7280" }}
        onPress={() => setCount(0)}
        containerStyle={styles.button}
      />

      <Button
        title="Go to Suggested Exercise"
        buttonStyle={{ backgroundColor: "#10b981" }}
        onPress={goToSuggested}
        containerStyle={styles.button}
      />

      <Button
        title="Back to Home"
        onPress={() => router.push("/")}
        containerStyle={styles.button}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8fafc",
  },
  count: {
    fontSize: 24,
    marginVertical: 10,
    fontWeight: "600",
  },
  button: {
    marginTop: 10,
    width: 250,
  },
});