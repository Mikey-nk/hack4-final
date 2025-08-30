// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHJzT8RhQAJ5O07NjGSNxcRdIgb_sHU8Q",
  authDomain: "ecotracker-c0956.firebaseapp.com",
  projectId: "ecotracker-c0956",
  storageBucket: "ecotracker-c0956.firebasestorage.app",
  messagingSenderId: "150511883117",
  appId: "1:150511883117:web:37ac697e8596b599148064",
  measurementId: "G-LFPYXXNL10"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = getAnalytics(app);

export default app;
