import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Navbar from "../../components/Navbar";
import { db } from "../../config/firebase";

const Rides = () => {
  const [rides, setRides] = useState([]);

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "rides"), (snapshot) => {
      setRides(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });
    return () => unsub();
  }, []);

  const handleCancelRide = async (id) => {
    try {
      await deleteDoc(doc(db, "rides", id));
      Alert.alert("Cancelled", "Ride booking cancel kar di gayi.");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.screen}>
      <Navbar />

      <View style={styles.body}>
        <Text style={styles.heading}>🚘 Booked Rides ({rides.length})</Text>

        <FlatList
          data={rides}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.empty}>Abhi koi ride book nahi ki gayi.</Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.carName}</Text>

                <Text style={styles.sub}>
                  📍 {item.city} • Rs. {item.rentPerDay}/day
                </Text>

                <Text style={styles.badge}>
                  ✅ {item.status} ({item.bookedBy})
                </Text>
              </View>

              <Pressable
                style={styles.cancelBtn}
                onPress={() => handleCancelRide(item.id)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Rides;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F1F5F9" },
  body: { flex: 1, padding: 16 },
  heading: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 12,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 14,
    marginBottom: 10,
    elevation: 2,
  },
  title: { fontSize: 16, fontWeight: "800", color: "#1E293B" },
  sub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  badge: {
    fontSize: 11,
    color: "#059669",
    fontWeight: "700",
    marginTop: 4,
  },
  cancelBtn: {
    backgroundColor: "#EF4444",
    paddingVertical: 7,
    paddingHorizontal: 11,
    borderRadius: 8,
  },
  cancelText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", marginTop: 30, color: "#64748B" },
});
