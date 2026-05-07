import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Tu nueva configuración de Firebase segura
const firebaseConfig = {
  apiKey: "AIzaSyCrthK9aj8FYXgLQ7wgL4BmCyPIO3WW_B0",
  authDomain: "campamento-brajot-2026-cc5f8.firebaseapp.com",
  projectId: "campamento-brajot-2026-cc5f8",
  storageBucket: "campamento-brajot-2026-cc5f8.firebasestorage.app",
  messagingSenderId: "881653936075",
  appId: "1:881653936075:web:05e90c2807aa46a019904e"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Exportamos la base de datos para usarla en las otras páginas
export const db = getFirestore(app);