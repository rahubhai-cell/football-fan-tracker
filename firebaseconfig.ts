// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDBUdV2Vnu8obTbyHfPplRCJyzmyK_g-cE",
  authDomain: "football-fan-tracker-app-da473.firebaseapp.com",
  projectId: "football-fan-tracker-app-da473",
  storageBucket: "football-fan-tracker-app-da473.firebasestorage.app",
  messagingSenderId: "448508582995",
  appId: "1:448508582995:web:1cfc21ee78e9e3dc73baa6",
  measurementId: "G-6DTVK30KFM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
export const db = getFirestore(app);
