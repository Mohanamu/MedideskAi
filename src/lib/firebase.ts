import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDv17zzqvgrBLswhATUQI1w56PhU7I2oxE",
  authDomain: "ai-course-3bc8b.firebaseapp.com",
  projectId: "ai-course-3bc8b",
  storageBucket: "ai-course-3bc8b.firebasestorage.app",
  messagingSenderId: "278246774976",
  appId: "1:278246774976:web:8fa2cf00735cfd35237525",
  measurementId: "G-96KRDQPP4N"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
