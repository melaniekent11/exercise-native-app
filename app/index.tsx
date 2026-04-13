import { Button, Text } from "@rneui/themed";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";

const exercises = [
  { name: "Push Ups", type: "repetition", suggested: "Plank" },
  { name: "Plank", type: "duration", suggested: "Squats" },
  { name: "Squats", type: "repetition", suggested: "Push Ups" },
];

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text h3 style={styles.title}>Exercises</Text>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.name}
        renderItem={({ item }) => (
          <Button
            title={item.name}
            buttonStyle={{ backgroundColor: "#2563eb" }}
            onPress={() =>
              router.push({
                pathname:
                  item.type === "repetition"
                    ? "/repetition"
                    : "/duration",
                params: {
                  name: item.name,
                  suggested: item.suggested,
                },
              })
            }
            containerStyle={styles.button}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f8fafc",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
    fontSize: 28,
    fontWeight: "bold",
  },
  button: {
    marginVertical: 8,
    width: 250,
  },
});