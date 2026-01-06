// Firebase Configuration
// IMPORTANT: Replace these with your actual Firebase project credentials
const firebaseConfig = {
    apiKey: "AIzaSyCMpkcLAw45Af4V6RDbLV240tbJGbs6Fas",
    authDomain: "mithun-4174c.firebaseapp.com",
    projectId: "mithun-4174c",
    storageBucket: "mithun-4174c.firebasestorage.app",
    messagingSenderId: "541516334072",
    appId: "1:541516334072:web:96d09374fb6d6a7c590c0d",
    measurementId: "G-244ZLRHB1D"
};

// Initialize Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.22.0/firebase-app.js";
import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js";
import {
    getFirestore,
    collection,
    doc,
    setDoc,
    getDoc,
    updateDoc,
    query,
    where,
    getDocs,
    addDoc,
    orderBy,
    limit,
    arrayUnion,
    Timestamp
} from "https://www.gstatic.com/firebasejs/9.22.0/firebase-firestore.js";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {
    auth,
    db,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile,
    collection,
    doc,
    setDoc,
    getDoc,
    updateDoc,
    query,
    where,
    getDocs,
    addDoc,
    orderBy,
    limit,
    arrayUnion,
    Timestamp
};
