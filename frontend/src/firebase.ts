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

// Firebase config from console
const firebaseConfig = {
  apiKey:"AIzaSyBI7WV9EdvaVV1lN3y96DL2LEqXpyV6ccI",
  authDomain: "propitious-home-finder.firebaseapp.com",
  projectId: "propitious-home-finder",
  storageBucket: "propitious-home-finder.firebasestorage.app",
  messagingSenderId: "1081479456954",
  appId: "1:1081479456954:web:8f3b76e6af51e915ab3a83",
  measurementId: "G-C7GVLTWPY4"
  // Add other fields if needed
};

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
