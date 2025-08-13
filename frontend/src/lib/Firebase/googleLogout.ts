// logout.js
import {signOutFirebase} from '../../firebase'
export async function logoutUser() {
  // Sign out from Firebase
  await signOutFirebase();

  // Ask backend to clear cookie
  await fetch("http://localhost:5000/auth/logout", {
    method: "POST",
    credentials: "include"
  });
}
