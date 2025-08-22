
import { getFirestore} from "firebase/firestore";
import { getAuth } from "firebase/auth";
import "firebase/auth";
import firebase from 'firebase/app';
import { initializeApp } from "firebase/app";
const firebaseConfig = {
  apiKey: "AIzaSyBxfznqNbhJ57Gm5NVm1cun2zjBoNHl12Y",
  authDomain: "lets-dressapp.firebaseapp.com",
  projectId: "lets-dressapp",
  storageBucket: "lets-dressapp.appspot.com",
  messagingSenderId: "308465156021",
  appId: "1:308465156021:web:f08bf2da6befab620ea3fc"
};

export const app = initializeApp(firebaseConfig);
 export const db= getFirestore(app);
export const Auth = getAuth(app);