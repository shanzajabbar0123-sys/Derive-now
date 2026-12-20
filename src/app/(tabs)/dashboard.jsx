import { useRouter } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    updateDoc,
} from "firebase/firestore";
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

const Dashboard = () => {
  const [carName, setCarName] = useState("");
  const [rentPerDay, setRentPerDay] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [cars, setCars] = useState([]);
  const [editId, setEditId] = useState(null);
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Protected Route: Bina login Dashboard band
  useEffect(() => {
    const unsubAuth = onAuthStateChanged(auth, (currUser) => {
      if (!currUser) router.replace("/signin");
      else setUser(currUser);
    });
    return () => unsubAuth();
  }, []);

  useEffect(() => {
    const unsubData = onSnapshot(collection(db, "cars"), (snapshot) => {
      setCars(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
    });
    return () => unsubData();
  }, []);

  const handleSaveCar = async () => {
    if (!carName || !rentPerDay || !city || !type) {
      Alert.alert("Missing Fields", "Saari fields likhein.");
      return;
    }
    try {
      if (editId) {
        await updateDoc(doc(db, "cars", editId), {
          carName,
          rentPerDay,
          city,
          type,
        });
        Alert.alert("Updated", "Car update ho gayi!");
        setEditId(null);
      } else {
        await addDoc(collection(db, "cars"), {
          carName,
          rentPerDay,
          city,
          type,
        });
        Alert.alert("Added", "Car fleet mein add ho gayi!");
      }
      setCarName("");
      setRentPerDay("");
      setCity("");
      setType("");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, "cars", id));
      Alert.alert("Deleted", "Car delete ho gayi.");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  const handleEditPress = (item) => {
    setEditId(item.id);
    setCarName(item.carName);
    setRentPerDay(item.rentPerDay);
    setCity(item.city);
    setType(item.type);
  };

  if (!user) return null;

  return (
    <View style={styles.screen}>
      <Navbar />
      <View style={styles.body}>
        <View style={styles.formCard}>
          <Text style={styles.heading}>
            {editId ? "✏️ Update Car" : "➕ Add Car to Fleet"}
          </Text>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Car Name"
              value={carName}
              onChangeText={setCarName}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Rent/Day (Rs)"
              keyboardType="numeric"
              value={rentPerDay}
              onChangeText={setRentPerDay}
            />
          </View>

          <View style={styles.row}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="City"
              value={city}
              onChangeText={setCity}
            />
            <TextInput
              style={[styles.input, { flex: 1 }]}
              placeholder="Type (Auto/Manual)"
              value={type}
              onChangeText={setType}
            />
          </View>

          <Pressable
            style={[styles.saveBtn, editId && { backgroundColor: "#F59E0B" }]}
            onPress={handleSaveCar}
          >
            <Text style={styles.saveText}>
              {editId ? "Update Car" : "Add Car"}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.subHeading}>Manage Cars ({cars.length})</Text>

        <FlatList
          data={cars}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.carName}</Text>
                <Text style={styles.cardSub}>
                  {item.city} • {item.type} • Rs. {item.rentPerDay}
                </Text>
              </View>

              <View style={styles.actions}>
                <Pressable
                  style={styles.editBtn}
                  onPress={() => handleEditPress(item)}
                >
                  <Text style={styles.actionText}>Edit</Text>
                </Pressable>

                <Pressable
                  style={styles.delBtn}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.actionText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default Dashboard;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F1F5F9" },
  body: { flex: 1, padding: 16 },
  formCard: {
    backgroundColor: "#FFF",
    padding: 14,
    borderRadius: 16,
    elevation: 3,
  },
  heading: {
    fontSize: 16,
    fontWeight: "800",
    color: "#0F172A",
    marginBottom: 10,
  },
  row: { flexDirection: "row", gap: 8 },
  input: {
    backgroundColor: "#F8FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 9,
    padding: 10,
    marginBottom: 8,
  },
  saveBtn: {
    backgroundColor: "#EA580C",
    padding: 12,
    borderRadius: 9,
    alignItems: "center",
  },
  saveText: { color: "#FFF", fontWeight: "700", fontSize: 14 },
  subHeading: {
    fontSize: 15,
    fontWeight: "700",
    color: "#334155",
    marginTop: 14,
    marginBottom: 8,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", color: "#1E293B" },
  cardSub: { fontSize: 12, color: "#64748B", marginTop: 2 },
  actions: { flexDirection: "row", gap: 6 },
  editBtn: {
    backgroundColor: "#F59E0B",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 7,
  },
  delBtn: {
    backgroundColor: "#EF4444",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 7,
  },
  actionText: { color: "#FFF", fontWeight: "700", fontSize: 12 },
});
