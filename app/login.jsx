import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useRouter } from "expo-router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/"); // ✅ redirect to Home
    } catch (err) {
      setError("⚠️ Invalid email or password");
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔹 App Title Section (SHOW-T) */}
      <Text style={styles.appTitle}>SHOW-T</Text>

      {/* 🔹 Card Section */}
      <View style={styles.card}>
        <Text style={styles.subtitle}>Welcome👋</Text>
        <Text style={styles.subtext}>Log in to continue your journey</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        {/* Email Input */}
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          placeholderTextColor="#00BFFF"
        />

        {/* Password Input */}
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          placeholderTextColor="#00BFFF"
        />

        {/* Login Button */}
        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>LOGIN</Text>
        </TouchableOpacity>

        {/* Divider */}
        <View style={styles.divider}>
          <View style={styles.line} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.line} />
        </View>

        {/* Signup Link */}
        <TouchableOpacity onPress={() => router.push("/signup")}>
          <Text style={styles.link}>Don’t have an account? Sign up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // 🔹 Page Container
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#050A1A", // dark neon blue-black background
    paddingHorizontal: 20,
  },

  // 🔹 SHOW-T Logo / Title
  appTitle: {
    fontSize: 48,
    fontWeight: "900",
    color: "#00FFFF",
    marginBottom: 40,
    textShadowColor: "#00BFFF",
    textShadowRadius: 20,
    letterSpacing: 3,
    fontFamily: "Orbitron", // futuristic type if available
  },

  // 🔹 Login Card
  card: {
    width: "90%",
    maxWidth: 400,
    backgroundColor: "rgba(15, 25, 50, 0.9)",
    borderRadius: 20,
    padding: 30,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#00FFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },

  // 🔹 Welcome Texts
  subtitle: {
    fontSize: 22,
    color: "#00FFFF",
    fontWeight: "700",
    marginBottom: 6,
  },
  subtext: {
    fontSize: 14,
    color: "#A9CCE3",
    marginBottom: 20,
  },

  // 🔹 Input Fields
  input: {
    width: "100%",
    backgroundColor: "#0F1E3D",
    borderWidth: 1,
    borderColor: "#00FFFF",
    padding: 14,
    marginVertical: 8,
    borderRadius: 12,
    fontSize: 16,
    color: "#E0EFFF",
    shadowColor: "#00FFFF",
    shadowOpacity: 0.4,
    shadowRadius: 5,
  },

  // 🔹 Login Button
  button: {
    backgroundColor: "#00BFFF",
    paddingVertical: 14,
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    marginTop: 18,
    shadowColor: "#00FFFF",
    shadowOpacity: 0.8,
    shadowRadius: 12,
    elevation: 6,
  },
  buttonText: {
    color: "#050A1A",
    fontWeight: "bold",
    fontSize: 16,
    letterSpacing: 1,
  },

  // 🔹 Divider (OR)
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
    width: "80%",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#00FFFF",
    opacity: 0.5,
  },
  dividerText: {
    color: "#00FFFF",
    marginHorizontal: 10,
    fontWeight: "600",
  },

  // 🔹 Link Text
  link: {
    marginTop: 5,
    color: "#00FFFF",
    fontSize: 15,
    fontWeight: "600",
    textShadowColor: "#00BFFF",
    textShadowRadius: 8,
  },

  // 🔹 Error Message
  error: {
    color: "#FF3366",
    marginBottom: 10,
    textAlign: "center",
    fontWeight: "500",
  },
});
