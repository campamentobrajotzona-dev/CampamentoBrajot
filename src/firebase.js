// Importamos las herramientas de Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Tus llaves de conexión de Campamento Brajot 2026
const firebaseConfig = {
  apiKey: "AIzaSyDSveMLSLJ7h07jZ8U5SMT8OJyJn853WbA",
  authDomain: "campamento-brajot-2026.firebaseapp.com",
  projectId: "campamento-brajot-2026",
  storageBucket: "campamento-brajot-2026.firebasestorage.app",
  messagingSenderId: "939833911895",
  appId: "1:939833911895:web:7391132aa04d8aa9de5112"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos para usarla en otras partes de la página
export const db = getFirestore(app);