// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAQ5NfXMkO5dGwhr-qilpBVcUS64Pnqmj4",
  authDomain: "react-firebase-auth-5f689.firebaseapp.com",
  projectId: "react-firebase-auth-5f689",
  storageBucket: "react-firebase-auth-5f689.firebasestorage.app",
  messagingSenderId: "364107458603",
  appId: "1:364107458603:web:74601658794ef634ede26e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);