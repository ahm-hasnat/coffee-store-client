// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDIozr0IxIstcDCEeJ1lglC82fiSNCORc0",
  authDomain: "fir-coffee-shop-d77e8.firebaseapp.com",
  projectId: "fir-coffee-shop-d77e8",
  storageBucket: "fir-coffee-shop-d77e8.firebasestorage.app",
  messagingSenderId: "194492206932",
  appId: "1:194492206932:web:3a88758514aafabc1342c1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);