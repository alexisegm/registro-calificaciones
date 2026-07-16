// UBICACIÓN: src/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Reemplaza este objeto con TU configuración de la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBbDda_h2ykv9qo4fux_UN4LFntYmDcgr8",
  authDomain: "registro-calificaciones-4482b.firebaseapp.com",
  projectId: "registro-calificaciones-4482b",
  storageBucket: "registro-calificaciones-4482b.firebasestorage.app",
  messagingSenderId: "508861956521",
  appId: "1:508861956521:web:7d7ea9aeedb0c2dc2e84b8",
  measurementId: "G-N1LPD9LVJK"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Inicializamos y exportamos la base de datos (Firestore) para usarla en otros archivos
export const db = getFirestore(app);