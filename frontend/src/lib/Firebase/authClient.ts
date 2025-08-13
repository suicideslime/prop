import { AppError } from "@/utils/AppError";
import {auth,signInWithGooglePopup} from  "../../firebase"
async function loginWIthGOogle(){
    try{
        const user = await signInWithGooglePopup()
        const idToken = await user.getIdToken()
        const res = await fetch("http://localhost:3002/auth/google", {
            method: "POST",
            credentials: "include",         // important to receive cookies from server
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ idToken })
          });
          if (!res.ok) throw new Error("Auth exchange failed");
          const json = await res.json(); // optional info
          return json;

    }catch(error){
        console.error("Google login failed", error);
        throw new AppError("Google login failed",404)
    }
}
