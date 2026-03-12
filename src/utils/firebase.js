// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAl2vYmAjVSaSV6t-6zy0STTzErZoj-NVI",
  authDomain: "netflix-gpt-d239d.firebaseapp.com",
  projectId: "netflix-gpt-d239d",
  storageBucket: "netflix-gpt-d239d.firebasestorage.app",
  messagingSenderId: "87279877531",
  appId: "1:87279877531:web:b163049b080a29d740f53e",
  measurementId: "G-9DWY4LLZ5C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);