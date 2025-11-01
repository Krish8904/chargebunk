// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";


// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBajJeXkvyoA-lBf-5wmj_pS0LYJNXb3J0",
  authDomain: "ev-charging-system-kg-01.firebaseapp.com",
  projectId: "ev-charging-system-kg-01",
  storageBucket: "ev-charging-system-kg-01.firebasestorage.app",
  messagingSenderId: "928536972449",
  appId: "1:928536972449:web:8e51326d904fe94c20f4e0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
