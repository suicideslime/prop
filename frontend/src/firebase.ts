// firebase.ts
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
  onIdTokenChanged,
  User
} from "firebase/auth"





// Firebase config from consoleNEXT_PUBLIC_
let firebaseConfig = {
  apiKey:     process.env.NEXT_PUBLIC_FIRE_BASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIRE_BASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIRE_BASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIRE_BASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIRE_BASE_MESSAGING_SENDER_ID,
  appId:process.env.NEXT_PUBLIC_FIRE_BASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIRE_BASE_MEASUREMENT_ID
};

// const firebaseConfig = {
//   apiKey: "AIzaSyA3rCluWuATr6bqLjRhOLPUtpZepXBcs9U",
//   authDomain: "propitious-home-finder-9c073.firebaseapp.com",
//   projectId: "propitious-home-finder-9c073",
//   storageBucket: "propitious-home-finder-9c073.firebasestorage.app",
//   messagingSenderId: "390329438463",
//   appId: "1:390329438463:web:592816c158b738bcf2fcca",
//   measurementId: "G-4CWZSBYVNT"
// };

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider(); 
export async function signInWithGooglePopup(): Promise<User> {
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export function signOutFirebase(): Promise<void> {
  return firebaseSignOut(auth);
}

export { onAuthStateChanged, onIdTokenChanged };


// Import the functions you need from the SDKs you need
