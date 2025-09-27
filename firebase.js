import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDEI4zJQ-BB04yT8rZJtH4foWhqsntyTQc",
  authDomain: "carconnect-84d16.firebaseapp.com",
  projectId: "carconnect-84d16",
  storageBucket: "carconnect-84d16.firebasestorage.app",
  messagingSenderId: "539526439437",
  appId: "1:539526439437:web:07fb75cd9175a79a216b44"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const auth = getAuth(app)

export { auth, db };
