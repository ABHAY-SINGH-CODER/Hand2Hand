/* This will help to store data authentication */

//This to initialize the firebase to the project 

 


let docSnap = null
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBKKpT_TjYuCGgnpW_980KalHV-hdNzZec",
    authDomain: "hand2-hand-4cpae4.firebaseapp.com",
    projectId: "hand2-hand-4cpae4",
    storageBucket: "hand2-hand-4cpae4.firebasestorage.app",
    messagingSenderId: "555592891737",
    appId: "1:555592891737:web:5c833edb81780f1f666048"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);


console.log(app)
//To connect to authentication part of the firebase

import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"
import {  signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"
const auth = getAuth(app)
import { signOut   } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"




//CurrentUserStatus
let CurrentUserStatus = {
    LoginIn : false,
    UserRole : null
}

//To Sign in Existing User


async function SignInTheUser(event){
    await signOut(auth)
    event.preventDefault()
    const email = document.getElementById('SignInEmail').value 
    const password = document.getElementById('SignInPassword').value


signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    
    const user = userCredential.user;
    console.log(user)
    CurrentUserStatus.LoginIn = true 
    console.log(CurrentUserStatus.LoginIn)
    localStorage.setItem("user", JSON.stringify(user));

    window.location.href = "MAINPAGE/Main.html"
   

  })
  .catch((error) => {

    

    const errorCode = error.code;
    const errorMessage = error.message;
  });

}


//SignUpPart for the user

import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"
import { getFirestore, doc } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"
  const db = getFirestore(); 
  
 
  const getDataById = async () => {
      const docRef = doc(db, "users", `${user.uid}`); // collection and doc ID
      docSnap = await getDoc(docRef);
    
   
     };
    
     
    
//This function will create new user 
async function CreateNewUser(event){
 await signOut(auth)
 event.preventDefault()
 const email = document.getElementById('SignUpEmail').value 
 const password = document.getElementById('SignUpPassword').value



createUserWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log("You Are Successfully login")
    // ...
      
   window.location.replace ("ForSignUp.html")
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.log(errorMessage)
    // ..
  });
  
  
 

}

//All Event Clickers 


//1.Login Button 

window.SignInTheUser = SignInTheUser
window.CreateNewUser = CreateNewUser

