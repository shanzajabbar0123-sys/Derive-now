import { useRouter } from "expo-router";
import { onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { useEffect, useState } from "react";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { auth } from "../config/firebase";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currUser) => {
      if (currUser) router.replace("/(tabs)/dashboard");
    });
    return () => unsubscribe();
  }, []);

  const handleSignIn = async () => {
    if (!email || !password) {
      Alert.alert("Missing Info", "Email aur password likhein.");
      return;
    }
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      if (userCredential.user) {
        Alert.alert("Welcome", "DriveNow login successful!");
        router.replace("/(tabs)/dashboard");
      }
    } catch (error) {
      Alert.alert("Login Failed", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🔑</Text>
        <Text style={styles.heading}>DriveNow Login</Text>
        <Text style={styles.sub}>
          Dashboard aur rides manage karne ke liye login karein
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Email Address"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable style={styles.btn} onPress={handleSignIn}>
          <Text style={styles.btnText}>Sign In</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/signup")}>
          <Text style={styles.link}>Account nahi hai? Sign Up karein</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SignIn;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#F1F5F9",
  },
  card: {
    backgroundColor: "#FFF",
    padding: 24,
    borderRadius: 18,
    elevation: 4,
  },
  icon: {
    fontSize: 36,
    textAlign: "center",
    marginBottom: 8,
  },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
    color: "#0F172A",
  },
  sub: {
    fontSize: 13,
    textAlign: "center",
    color: "#64748B",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    padding: 13,
    marginBottom: 14,
  },
  btn: {
    backgroundColor: "#EA580C",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  btnText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
  link: {
    marginTop: 18,
    textAlign: "center",
    color: "#EA580C",
    fontWeight: "600",
  },
});
