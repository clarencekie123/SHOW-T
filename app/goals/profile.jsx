import { View, Text, TouchableOpacity, StyleSheet, Image, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../context/AuthContext";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";

export default function Profile() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [profilePic, setProfilePic] = useState(null);
  const [nickname, setNickname] = useState("User");
  const [fullName, setFullName] = useState("Cyber Soul");
  const [editingNickname, setEditingNickname] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const pickProfilePic = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfilePic(result.assets[0].uri);
    }
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Profile</Text>

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <TouchableOpacity onPress={pickProfilePic}>
          <Image
            source={{
              uri:
                profilePic ||
                "https://cdn-icons-png.flaticon.com/512/1077/1077012.png",
            }}
            style={styles.profilePic}
          />
        </TouchableOpacity>

        <View style={styles.statsContainer}>
          {/* Tappable Talents */}
          <TouchableOpacity
            style={styles.stat}
            onPress={() => router.push("/goals")}
          >
            <Text style={styles.statNumber}>10</Text>
            <Text style={styles.statLabel}>Talents</Text>
          </TouchableOpacity>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>986K</Text>
            <Text style={styles.statLabel}>Followers</Text>
          </View>

          <View style={styles.stat}>
            <Text style={styles.statNumber}>2M</Text>
            <Text style={styles.statLabel}>Likes</Text>
          </View>
        </View>
      </View>

      {/* Name + Nickname Section */}
      {editingNickname ? (
        <View style={styles.editSection}>
          <TextInput
            style={styles.input}
            value={nickname}
            onChangeText={setNickname}
            placeholder="Enter nickname"
            placeholderTextColor="#00FFFF"
          />
          <TextInput
            style={styles.input}
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter name"
            placeholderTextColor="#00FFFF"
          />
          <TouchableOpacity
            style={styles.saveButton}
            onPress={() => setEditingNickname(false)}
          >
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.nameSection}>
          <Text style={styles.fullName}>{fullName}</Text>
          <Text style={styles.nickname}>@{nickname}</Text>
          <Text style={styles.email}>{user?.email}</Text>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => setEditingNickname(true)}
          >
            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Logout */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0F24",
    alignItems: "center",
    paddingTop: 60,
  },
  header: {
    color: "#00FFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 30,
    textShadowColor: "#00FFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 1.5,
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-evenly",
    width: "90%",
    marginBottom: 30,
  },
  profilePic: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#00FFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.9,
    shadowRadius: 10,
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "55%",
  },
  stat: {
    alignItems: "center",
  },
  statNumber: {
    color: "#00FFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#E0E0E0",
    fontSize: 14,
  },
  nameSection: {
    alignItems: "center",
  },
  fullName: {
    color: "#00FFFF",
    fontSize: 20,
    fontWeight: "bold",
    textShadowColor: "#00FFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  nickname: {
    color: "#9BC9FF",
    fontSize: 16,
    marginBottom: 6,
  },
  email: {
    color: "#4F7FFF",
    marginBottom: 20,
    fontSize: 13,
  },
  editButton: {
    backgroundColor: "#007BFF",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 30,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.8,
    shadowRadius: 8,
    marginBottom: 30,
  },
  editText: {
    color: "#E0E0E0",
    fontWeight: "bold",
    fontSize: 16,
  },
  editSection: {
    alignItems: "center",
  },
  input: {
    width: 250,
    backgroundColor: "#1A1F3A",
    color: "#00FFFF",
    borderWidth: 1,
    borderColor: "#00FFFF",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    textAlign: "center",
  },
  saveButton: {
    backgroundColor: "#007BFF",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 25,
  },
  buttonText: {
    color: "#E0E0E0",
    fontWeight: "bold",
    fontSize: 15,
  },
  logoutButton: {
    position: "absolute",
    bottom: 50,
    backgroundColor: "#1A1F3A",
    borderColor: "#00FFFF",
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 40,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.7,
    shadowRadius: 8,
  },
  logoutText: {
    color: "#00FFFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});
