import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Keyboard,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useGoals } from "../../../hooks/useGoals";
import { useAuth } from "../../context/AuthContext";

const UpdateGoal = () => {
  const { id } = useLocalSearchParams();
  const { goals, updateGoal } = useGoals();
  const { user } = useAuth();
  const router = useRouter();

  const [goalText, setGoalText] = useState("");

  useEffect(() => {
    const goal = goals.find((g) => g.id === id);
    if (goal) setGoalText(goal.goal);
  }, [id, goals]);

  const handleUpdate = async () => {
    if (goalText.trim() === "") return;
    await updateGoal(id, { goal: goalText });
    Keyboard.dismiss();
    router.push("/goals");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* 🔹 Header / Profile Row */}
      <View style={styles.header}>
        <Image
          source={{
            uri:
              user?.photoURL ||
              "https://cdn-icons-png.flaticon.com/512/1077/1077012.png",
          }}
          style={styles.profileImage}
        />
        <View>
          <Text style={styles.username}>{user?.displayName || "Clarence Niño Warain"}</Text>
          <Text style={styles.subtext}>Editing your talent...</Text>
        </View>
      </View>

      {/* 🔹 Editable Post Area */}
      <View style={styles.postContainer}>
        <TextInput
          style={styles.input}
          value={goalText}
          onChangeText={setGoalText}
          placeholder="What talent are you updating?"
          placeholderTextColor="#00FFFF"
          multiline
        />
      </View>

      {/* 🔹 Action Button */}
      <Pressable onPress={handleUpdate} style={styles.button}>
        <Text style={styles.buttonText}>💾 Save Changes</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default UpdateGoal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24", // dark neon backdrop
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#00FFFF",
    marginRight: 15,
  },
  username: {
    color: "#00FFFF",
    fontSize: 18,
    fontWeight: "bold",
    textShadowColor: "#00BFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  subtext: {
    color: "#B0E0E6",
    fontSize: 13,
    marginTop: 3,
  },
  postContainer: {
    backgroundColor: "#101832",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#00FFFF",
    padding: 15,
    marginBottom: 25,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  input: {
    color: "#E0FFFF",
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "#007BFF",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 10,
  },
  buttonText: {
    color: "#E0E0E0",
    fontSize: 18,
    fontWeight: "bold",
    letterSpacing: 1,
  },
});
