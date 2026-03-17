import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // ✅ use this (NOT initializeAuth)
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyB7hO5tETHdPIjJbZ9ZuJUm6B01xOfeCGA",
  authDomain: "mobile-app-9b59d.firebaseapp.com",
  projectId: "mobile-app-9b59d",
  storageBucket: "mobile-app-9b59d.firebasestorage.app",
  messagingSenderId: "436197593249",
  appId: "1:436197593249:web:7d3e38e418ef35543720e0"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); // ✅ FIXED
export const db = getFirestore(app);