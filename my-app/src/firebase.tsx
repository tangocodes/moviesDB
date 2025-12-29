// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCaVFV8THJVCzNbqe5v4ZF35hDvDAekxBM",
  authDomain: "moviesdb-de76f.firebaseapp.com",
  projectId: "moviesdb-de76f",
  storageBucket: "moviesdb-de76f.firebasestorage.app",
  messagingSenderId: "738803176576",
  appId: "1:738803176576:web:4765a5c7f49716c9fc4265",
  measurementId: "G-G8WLHK5DT5"
};
const fireBaseapp = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(fireBaseapp);
export const analytics = getAnalytics(fireBaseapp);
export default fireBaseapp;