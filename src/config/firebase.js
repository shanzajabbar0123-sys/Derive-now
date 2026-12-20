import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCp9gROzDRXCupQndBuDw44Ehy2dck2qj4",
  authDomain: "derive-now.firebaseapp.com",
  projectId: "derive-now",
  storageBucket: "derive-now.firebasestorage.app",
  messagingSenderId: "538354515551",
  appId: "1:538354515551:web:be27cecb24ec13a25125ea",
  measurementId: "G-6SGLQPXG5Q",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
