import { useRouter } from "expo-router";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import { auth } from "../config/firebase";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currUser) => setUser(currUser));
    return () => unsub();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      Alert.alert("Logged Out", "DriveNow se logout ho gaye hain.");
      router.replace("/signin");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.navbar}>
      <View style={styles.brand}>
        <View style={styles.logoBox}>
          <Text style={{ fontSize: 18 }}>🚘</Text>
        </View>
        <View>
          <Text style={styles.logo}>DriveNow</Text>
          <Text style={styles.email} numberOfLines={1}>
            {user ? user.email : "Guest Rider"}
          </Text>
        </View>
      </View>

      <View style={styles.row}>
        {user ? (
          <Pressable style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.btnText}>Logout</Text>
          </Pressable>
        ) : (
          <>
            <Pressable
              style={styles.signInBtn}
              onPress={() => router.push("/signin")}
            >
              <Text style={styles.btnText}>Sign In</Text>
            </Pressable>

            <Pressable
              style={styles.signUpBtn}
              onPress={() => router.push("/signup")}
            >
              <Text style={styles.btnText}>Sign Up</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
};

export default Navbar;

const styles = StyleSheet.create({
  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 15,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
    elevation: 4,
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#EA580C",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: { color: "#FFF", fontSize: 19, fontWeight: "800" },
  email: { color: "#94A3B8", fontSize: 11, maxWidth: 130 },
  row: { flexDirection: "row", gap: 8 },
  signInBtn: {
    backgroundColor: "#EA580C",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  signUpBtn: {
    backgroundColor: "#10B981",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  logoutBtn: {
    backgroundColor: "#EF4444",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  btnText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
});
