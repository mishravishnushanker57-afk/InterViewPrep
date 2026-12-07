
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_APIKEY ,
  authDomain: "interviewprep-12a5b.firebaseapp.com",
  projectId: "interviewprep-12a5b",
  storageBucket: "interviewprep-12a5b.firebasestorage.app",
  messagingSenderId: "565305661120",
  appId: "1:565305661120:web:9a02954432367b52fe3f25",
  measurementId: "G-6NSMQCRDF1"
};

const app = initializeApp(firebaseConfig);

const auth =getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}