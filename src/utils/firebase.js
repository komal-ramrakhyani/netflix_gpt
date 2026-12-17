// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCXvVKrQ-hkXRRjzKXPUUPKf6sY3SvxKSQ",
  authDomain: "netflixgpt-2dcd2.firebaseapp.com",
  projectId: "netflixgpt-2dcd2",
  storageBucket: "netflixgpt-2dcd2.firebasestorage.app",
  messagingSenderId: "574931352854",
  appId: "1:574931352854:web:91feaddaae9dc76c872437",
  measurementId: "G-9RJL3XM1KP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();