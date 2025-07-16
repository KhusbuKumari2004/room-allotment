// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // ✅ ADD THIS
// import { getAnalytics } from "firebase/analytics"; // ❌ Not needed for now

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAV99IfTlluw3vKuR_oyMqOh_ti6R8PAGo",
  authDomain: "room-allotment-c5f41.firebaseapp.com",
  projectId: "room-allotment-c5f41",
  storageBucket: "room-allotment-c5f41.firebasestorage.app",
  messagingSenderId: "1023939740572",
  appId: "1:1023939740572:web:fca120577b3d53a44bfe59",
  measurementId: "G-R0K30P19D1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // ❌ Not needed

const db = getFirestore(app); // ✅ Now this line works
export { db };
