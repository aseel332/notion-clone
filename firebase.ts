// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDeB9_41eeTUuqNI8BVTssR7pBGFSW1xT4",
  authDomain: "notion-clone-b8095.firebaseapp.com",
  projectId: "notion-clone-b8095",
  storageBucket: "notion-clone-b8095.firebasestorage.app",
  messagingSenderId: "481105187696",
  appId: "1:481105187696:web:703e347a9642cfa0def5b5"
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export {db};