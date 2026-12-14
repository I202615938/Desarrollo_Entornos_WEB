import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyB-QUX2N_f8bSOXnHmluYOXH1uyOvrCF0A",
  authDomain: "riesgo-total-a225a.firebaseapp.com",
  projectId: "riesgo-total-a225a",
  storageBucket: "riesgo-total-a225a.firebasestorage.app",
  messagingSenderId: "998279437318",
  appId: "1:998279437318:web:e3382ca9702acfb049f787"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);