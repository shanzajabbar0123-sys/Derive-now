import { useRouter } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import { auth } from "../config/firebase";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert("Missing Info", "Email aur password dono likhein.");
      return;
    }
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password,
      );
      if (userCredential.user) {
        Alert.alert("Success", "DriveNow account ban gaya!");
        router.replace("/(tabs)/dashboard");
      }
    } catch (error) {
      Alert.alert("Sign Up Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🚘</Text>
        <Text style={styles.heading}>Join DriveNow</Text>
        <Text style={styles.sub}>Apna naya ride booking account banayein</Text>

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
          placeholder="Password (min 6 characters)"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <Pressable style={styles.btn} onPress={handleSignUp}>
          <Text style={styles.btnText}>Create Account</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/signin")}>
          <Text style={styles.link}>Pehle se account hai? Sign In karein</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default SignUp;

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
