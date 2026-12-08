import { ScrollView, StyleSheet, Text, View } from "react-native";

const Drivers = () => {
  const driversList = [
    {
      id: 1,
      name: "Ali Raza",
      vehicle: "Honda Civic (AC Car)",
      rating: "4.9 ★",
    },
    {
      id: 2,
      name: "Usman Tariq",
      vehicle: "Suzuki Alto (Mini)",
      rating: "4.7 ★",
    },
    {
      id: 3,
      name: "Bilal Ahmed",
      vehicle: "Honda CD 70 (Bike)",
      rating: "4.8 ★",
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Nearby Drive-now Captains</Text>
      {driversList.map((driver) => (
        <View key={driver.id} style={styles.card}>
          <Text style={styles.name}>{driver.name}</Text>
          <Text style={styles.details}>{driver.vehicle}</Text>
          <Text style={styles.rating}>{driver.rating}</Text>
        </View>
      ))}
    </ScrollView>
  );
};

export default Drivers;

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#F5F7FA" },
  title: { fontSize: 20, fontWeight: "bold", color: "#333", marginBottom: 15 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  name: { fontSize: 17, fontWeight: "bold", color: "#1E88E5" },
  details: { fontSize: 14, color: "#555", marginTop: 4 },
  rating: { fontSize: 14, fontWeight: "600", color: "#F59E0B", marginTop: 6 },
});
