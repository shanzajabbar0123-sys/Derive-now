import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import {
  Alert,
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { db } from "../../config/firebase";

const Home = () => {
  const [passengerName, setPassengerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [dropoffLocation, setDropoffLocation] = useState("");
  const [carType, setCarType] = useState("");

  const handleBookRide = async () => {
    if (
      !passengerName ||
      !phoneNumber ||
      !pickupLocation ||
      !dropoffLocation ||
      !carType
    ) {
      Alert.alert("Missing Details", "Please fill in all the fields!");
      return;
    }

    try {
      const docRef = await addDoc(collection(db, "rides"), {
        passengerName,
        phoneNumber,
        pickupLocation,
        dropoffLocation,
        carType,
        status: "Pending",
        createdAt: new Date().toISOString(),
      });

      if (docRef.id) {
        Alert.alert("Ride Booked!", `Your Drive-now Ride ID: ${docRef.id}`);
        setPassengerName("");
        setPhoneNumber("");
        setPickupLocation("");
        setDropoffLocation("");
        setCarType("");
      }
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Could not book ride: " + error.message);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Drive-now</Text>
      <Text style={styles.subHeading}>Fast & Safe Rides Anywhere</Text>

      <Text style={styles.label}>Passenger Name</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        value={passengerName}
        onChangeText={setPassengerName}
      />

      <Text style={styles.label}>Phone Number</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 0300-1234567"
        keyboardType="phone-pad"
        value={phoneNumber}
        onChangeText={setPhoneNumber}
      />

      <Text style={styles.label}>Pickup Location</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Lahore Cantt"
        value={pickupLocation}
        onChangeText={setPickupLocation}
      />

      <Text style={styles.label}>Dropoff Location</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Liberty Market, Gulberg"
        value={dropoffLocation}
        onChangeText={setDropoffLocation}
      />

      <Text style={styles.label}>Vehicle Type</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Bike, Mini, AC Car"
        value={carType}
        onChangeText={setCarType}
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Submit & Book Ride"
          color="#1E88E5"
          onPress={handleBookRide}
        />
      </View>
    </ScrollView>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E88E5",
    textAlign: "center",
    marginTop: 10,
  },
  subHeading: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 25,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 5,
  },
  input: {
    height: 46,
    backgroundColor: "#fff",
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 30,
  },
});
