import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useGoals } from "../../hooks/useGoals";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext"; // ✅ Import Auth Context

export default function Goals() {
  const { goals, deleteGoal } = useGoals();
  const { user } = useAuth(); // ✅ get user info
  const router = useRouter();

  // Default fallback values if no user photo/name
  const userName = user?.displayName || user?.email?.split("@")[0] || "Cyber Soul";
  const userPhoto =
    user?.photoURL ||
    "https://cdn-icons-png.flaticon.com/512/1077/1077012.png";

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Your Hidden Talents</Text>

      {goals.length === 0 ? (
        <Text style={styles.emptyText}>No talents yet. Add one!!!</Text>
      ) : (
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 80 }}
          renderItem={({ item }) => (
            <View style={styles.postCard}>
              {/* 🔗 User Profile Section (Dynamic) */}
              <TouchableOpacity
                style={styles.userRow}
                onPress={() => router.push("/goals/profile")} // ✅ go to profile tab
              >
                <Image source={{ uri: userPhoto }} style={styles.avatar} />
                <View>
                  <Text style={styles.username}>{userName}</Text>
                  <Text style={styles.dateText}>Posted just now</Text>
                </View>
              </TouchableOpacity>

              {/* 🧠 Talent Content */}
              <Text style={styles.caption}>{item.goal}</Text>

              <View style={styles.divider} />

              {/* ⚙️ Actions */}
              <View style={styles.actionsRow}>
                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => router.push(`/goals/update/${item.id}`)}
                >
                  <Image
                    source={{
                      uri: "https://cdn-icons-png.flaticon.com/512/1828/1828911.png",
                    }}
                    style={styles.icon}
                  />
                  <Text style={styles.iconLabel}>Edit</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.iconButton}
                  onPress={() => deleteGoal(item.id)}
                >
                  <Image
                    source={{
                      uri: "https://cdn-icons-png.flaticon.com/512/1214/1214428.png",
                    }}
                    style={styles.icon}
                  />
                  <Text style={styles.iconLabel}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050A1A",
    paddingHorizontal: 12,
    paddingTop: 40,
  },
  header: {
    color: "#00E5FF",
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    textShadowColor: "#00FFFF",
    textShadowRadius: 12,
    letterSpacing: 1,
  },
  emptyText: {
    color: "#7DF9FF",
    fontSize: 16,
    textAlign: "center",
    marginTop: 40,
  },
  postCard: {
    backgroundColor: "rgba(10, 20, 40, 0.95)",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#00FFFF",
    marginBottom: 20,
    padding: 15,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.6,
    shadowRadius: 15,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  avatar: {
    width: 45,
    height: 45,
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
  caption: {
    color: "#E0FFFF",
    fontSize: 18,
    marginVertical: 10,
    lineHeight: 24,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(0, 255, 255, 0.2)",
    marginVertical: 8,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 10,
  },
  iconButton: {
    alignItems: "center",
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: "#00E5FF",
    marginBottom: 4,
  },
  iconLabel: {
    color: "#7DF9FF",
    fontSize: 13,
  },
});
