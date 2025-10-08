import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      router.replace("/"); // ✅ redirect to Home
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 App Branding */}
      <Text style={styles.logo}>SHOW-T</Text>

      {/* 🔹 Signup Card */}
      <View style={styles.card}>
        <Text style={styles.title}>Create Account</Text>
        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#00BFFF"
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#00BFFF"
        />

        <TouchableOpacity style={styles.button} onPress={handleSignup}>
          <Text style={styles.buttonText}>SIGN UP</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.link}>Already have an account? Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 🔹 Fullscreen background
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#050A18", // deep cyberpunk blue-black
    paddingHorizontal: 20,
  },
  // 🔹 Logo / Title
  logo: {
    fontSize: 42,
    fontWeight: "900",
    color: "#00FFFF",
    marginBottom: 30,
    textShadowColor: "#00BFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    letterSpacing: 2,
  },
  // 🔹 Signup card
  card: {
    width: "90%",
    maxWidth: 400,
    backgroundColor: "rgba(15, 25, 50, 0.95)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00FFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.7,
    shadowRadius: 20,
    elevation: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 25,
    color: "#00FFFF",
    textAlign: "center",
    textShadowColor: "#00BFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  input: {
    width: "100%",
    backgroundColor: "#0A1633",
    borderWidth: 1,
    borderColor: "#00FFFF",
    padding: 14,
    marginVertical: 8,
    borderRadius: 10,
    fontSize: 16,
    color: "#E0EFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  button: {
    backgroundColor: "#00BFFF",
    paddingVertical: 14,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: "#0A0F24",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    marginTop: 20,
    color: "#00FFFF",
    fontSize: 15,
    fontWeight: "600",
    textShadowColor: "#00BFFF",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  error: {
    color: "#FF3366",
    marginBottom: 10,
    textAlign: "center",
  },
});
