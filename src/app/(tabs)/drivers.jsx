import { FlatList, StyleSheet, Text, View } from "react-native";
import Navbar from "../../components/Navbar";

const DRIVERS_LIST = [
  {
    id: "1",
    name: "Ahmed Raza",
    city: "Lahore",
    rating: "4.9 ⭐",
    car: "Honda Civic",
  },
  {
    id: "2",
    name: "Usman Tariq",
    city: "Islamabad",
    rating: "4.8 ⭐",
    car: "Toyota Corolla",
  },
  {
    id: "3",
    name: "Bilal Khan",
    city: "Karachi",
    rating: "4.7 ⭐",
    car: "Kia Sportage",
  },
];

const Drivers = () => {
  return (
    <View style={styles.screen}>
      <Navbar />

      <View style={styles.body}>
        <Text style={styles.heading}>👨‍✈️ Verified DriveNow Captains</Text>

        <FlatList
          data={DRIVERS_LIST}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.avatar}>🧑‍✈️</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.sub}>
                  📍 {item.city} • {item.car}
                </Text>
              </View>

              <Text style={styles.rating}>{item.rating}</Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Drivers;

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
  avatar: { fontSize: 28, marginRight: 12 },
  name: { fontSize: 16, fontWeight: "700", color: "#1E293B" },
  sub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  rating: { fontSize: 13, fontWeight: "800", color: "#D97706" },
});
