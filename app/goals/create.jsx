import { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  Pressable,
  Keyboard,
  Image,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";

const Create = () => {
  const [goal, setGoal] = useState("");
  const { createGoal } = useGoals();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!goal.trim()) return;
    await createGoal({
      goal,
      progress: 0,
    });
    setGoal("");
    Keyboard.dismiss();
    router.push("/goals");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 🧑 Profile Header like "Your Hidden Talents" */}
      <View style={styles.userRow}>
        <Image
          source={{
            uri: "https://cdn-icons-png.flaticon.com/512/1077/1077012.png",
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.username}>Clarence Niño Warain</Text>
          <Text style={styles.dateText}>Ready to share a new talent?</Text>
        </View>
      </View>

      {/* 🔥 Title */}
      <Text style={styles.title}>Show Your Talent</Text>

      {/* ✍ Input */}
      <TextInput
        style={styles.input}
        placeholder="What is your hidden talent?"
        placeholderTextColor="#00FFFF"
        value={goal}
        onChangeText={setGoal}
      />

      {/* 🚀 Button */}
      <Pressable onPress={handleSubmit} style={styles.button}>
        <Text style={styles.buttonText}>Show It</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050A1A", // same deep cyberpunk tone
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    top: 70,
    left: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: "#00FFFF",
    marginRight: 10,
  },
  username: {
    color: "#00FFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  dateText: {
    color: "#7DF9FF",
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    textAlign: "center",
    marginBottom: 30,
    fontWeight: "bold",
    color: "#00E5FF",
    textShadowColor: "#00FFFF",
    textShadowRadius: 15,
    letterSpacing: 1.2,
    marginTop: 40,
  },
  input: {
    width: "90%",
    backgroundColor: "rgba(15, 25, 45, 0.95)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 25,
    color: "#00FFFF",
    borderWidth: 1.2,
    borderColor: "#00FFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.8,
    shadowRadius: 10,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#002F6C",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#00FFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 1,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: "#00FFFF",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
    textShadowColor: "#00FFFF",
    textShadowRadius: 8,
    letterSpacing: 1.2,
  },
});
