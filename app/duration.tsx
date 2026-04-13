import { Button, Text } from "@rneui/themed";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";

function pad(num: number) {
  return String(num).padStart(2, "0");
}

function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${pad(minutes)}:${pad(seconds)}`;
}

export default function DurationExercise() {
  const router = useRouter();
  const { name, suggested } = useLocalSearchParams();

  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      intervalRef.current = null;
    };
  }, [isRunning]);

  function goToSuggested() {
    if (!suggested) return;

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
      <Text style={styles.timer}>{formatTime(seconds)}</Text>

      <Button
        title={isRunning ? "Pause" : "Start"}
        buttonStyle={{ backgroundColor: "#2563eb" }}
        onPress={() => setIsRunning(!isRunning)}
        containerStyle={styles.button}
      />

      <Button
        title="Reset"
        buttonStyle={{ backgroundColor: "#6b7280" }}
        onPress={() => {
          setSeconds(0);
          setIsRunning(false);
        }}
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
  timer: {
    fontSize: 36,
    marginVertical: 15,
    fontWeight: "bold",
  },
  button: {
    marginTop: 10,
    width: 250,
  },
});