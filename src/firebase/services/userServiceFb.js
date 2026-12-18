import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { doc , getDoc } from "firebase/firestore";
import { db } from "../firebase";


// google singin 
export const userSingIn =async ()=>{
    const auth = getAuth()
    const provider = new GoogleAuthProvider();
    const userCredential = await signInWithPopup(auth, provider);
    const user = userCredential.user;
    // chek user exict or not 
    const userRef = doc(db,"user" , user.uid);
    const userData = await getDoc(userRef);
    return {value:userData.exists() , email:user.email , uid:user.uid}
}  


// user profile data 
 export const userProfileData = async(user)=>{
 const docRef = doc(db, "user", user.uid);
 const docSnap = await getDoc(docRef);
 return docSnap.exists() ? docSnap.data() : null;
}
 
    
