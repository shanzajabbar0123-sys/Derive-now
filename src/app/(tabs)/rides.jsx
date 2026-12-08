import { StyleSheet, Text, View } from "react-native";

const Rides = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Drive-now Rides</Text>
      <Text style={styles.text}>
        All rides you submit from the Book Ride tab are saved directly in
        Firebase Firestore!
      </Text>
    </View>
  );
};

export default Rides;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#F5F7FA",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1E88E5",
    marginBottom: 10,
  },
  text: { fontSize: 15, color: "#555", textAlign: "center" },
});
