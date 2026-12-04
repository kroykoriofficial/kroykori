
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Firebase Project Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAltB43sYXTci47F1AqjXrmCqpms9HgkYM",
  authDomain: "kroykori-official.firebaseapp.com",
  projectId: "kroykori-official",
  storageBucket: "kroykori-official.firebasestorage.app",
  messagingSenderId: "977992800093",
  appId: "1:977992800093:web:8dda32bd49f245a1b6bab4",
  measurementId: "G-WMWNRKJDH0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Services
const auth = getAuth(app);
const db = getFirestore(app);

// Export for other HTML pages
export { app, auth, db };
