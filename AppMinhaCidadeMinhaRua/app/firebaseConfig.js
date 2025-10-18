// firebaseConfig.js
import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import { initializeApp } from 'firebase/app';
import { getStorage } from 'firebase/storage'; // <-- Importe getStorage

// ⚠️ Cole aqui o trecho do Firebase Console (const firebaseConfig = { ... })
const firebaseConfig = {
  apiKey: "AIzaSyDhw3S4Qbx7MmuV6_26r2mUUSQ06N54y-A",
  authDomain: "minha-cidade-minha-rua.firebaseapp.com",
  projectId: "minha-cidade-minha-rua",
  storageBucket: "minha-cidade-minha-rua.firebasestorage.app",
  messagingSenderId: "596858013792",
  appId: "1:596858013792:web:2a3c63077208af035e5b05",
  measurementId: "G-F4LHZ9ENN5",
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const db = firebase.firestore();

export { db };
