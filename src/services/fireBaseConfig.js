// Geovana Silva de Oliveira - 2022.2.8019
// Laura Andrade Pires - 2022.2.8116

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth"; 

const firebaseConfig = {
  apiKey: "AIzaSyCgYU0UlYFYCsrG5P-J9_IivaQd5-NrbrU",
  authDomain: "lamigas-brecho.firebaseapp.com",
  projectId: "lamigas-brecho",
  storageBucket: "lamigas-brecho.firebasestorage.app",
  messagingSenderId: "613022309660",
  appId: "1:613022309660:web:a61fd75ee125e21091aed9"
};


const app = initializeApp(firebaseConfig);

export const db = getFirestore(app); 
export const auth = getAuth(app);   