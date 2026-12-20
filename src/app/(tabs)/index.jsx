import { addDoc, collection, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from "react-native";
import Navbar from "../../components/Navbar";
import { auth, db } from "../../config/firebase";

const Home = () => {
  const [cars, setCars] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "cars"), (snapshot) => {
      setCars(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsub();
  }, []);

  const handleBookRide = async (car) => {
    try {
      await addDoc(collection(db, "rides"), {
        carName: car.carName,
        city: car.city,
        rentPerDay: car.rentPerDay,
        bookedBy: auth.currentUser ? auth.currentUser.email : "Guest Rider",
        status: "Confirmed",
      });

      Alert.alert(
        "Ride Booked! 🎉",
        `${car.carName} book ho gayi hai. 'My Rides' tab mein dekhein.`,
      );
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const filteredCars = cars.filter(
    (item) =>
      item.carName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.city?.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <View style={styles.screen}>
      <Navbar />

      <View style={styles.body}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>DriveNow Fleet</Text>
          <Text style={styles.heroSub}>
            Search & book your favorite ride in seconds
          </Text>
        </View>

        <TextInput
          style={styles.search}
          placeholder="🔍 Search by car name or city..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <FlatList
          data={filteredCars}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Koi car nahi mili. Dashboard se add karein!
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.carIcon}>🚗</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.carName}</Text>
                <Text style={styles.sub}>
                  📍 {item.city} • {item.type}
                </Text>
                <Text style={styles.price}>Rs. {item.rentPerDay} / day</Text>
              </View>

              <Pressable
                style={styles.bookBtn}
                onPress={() => handleBookRide(item)}
              >
                <Text style={styles.bookText}>Book Now</Text>
              </Pressable>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F1F5F9" },
  body: { flex: 1, padding: 16 },
  hero: {
    backgroundColor: "#EA580C",
    padding: 18,
    borderRadius: 16,
    marginBottom: 14,
  },
  heroTitle: { color: "#FFF", fontSize: 20, fontWeight: "800" },
  heroSub: { color: "#FFEDD5", fontSize: 13, marginTop: 2 },
  search: {
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    marginBottom: 14,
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
  carIcon: { fontSize: 28, marginRight: 12 },
  title: { fontSize: 16, fontWeight: "800", color: "#0F172A" },
  sub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  price: {
    fontSize: 14,
    fontWeight: "700",
    color: "#059669",
    marginTop: 4,
  },
  bookBtn: {
    backgroundColor: "#0F172A",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  bookText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
  empty: { textAlign: "center", marginTop: 30, color: "#64748B" },
});
