// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- Importe getFirestore
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
 import { initializeAuth, getReactNativePersistence } from "firebase/auth"; // ✅ Mudança aqui
import AsyncStorage from '@react-native-async-storage/async-storage'; // ✅ Adicione

// Configuração do projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDhw3S4Qbx7NmuV6_26r2mUU5QO6NS4y-A",
  authDomain: "minha-cidade-minha-rua.firebaseapp.com",
  projectId: "minha-cidade-minha-rua",
  storageBucket: "minha-cidade-minha-rua.firebasestorage.app",
  messagingSenderId: "596858013792",
  appId: "1:596858013792:web:2a3c63077208af035e5b05",
  measurementId: "G-F4LHZ9ENN5"
};

// inicializa o Firebase
const app = initializeApp(firebaseConfig);

// inicializa Firestore e Storage (modular API)
const db = getFirestore(app);
const storage = getStorage(app);
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

export { db, storage, auth };
