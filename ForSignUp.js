  import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
  import { getFirestore, doc, setDoc ,serverTimestamp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"
  
    // TODO: Add SDKs for Firebase products that you want to use
    // https://firebase.google.com/docs/web/setup#available-libraries

  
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
   
  //To connect to authentication part of the firebase

  import { getAuth,onAuthStateChanged,signOut   } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"
  const auth = getAuth(app)
  

  onAuthStateChanged(auth, (user) => {
      if (user) {
        // User is signed in
        console.log("User Info:");
        console.log("UID:", user.uid);
        console.log("Email:", user.email);
        console.log("Display Name:", user.displayName);
        console.log("Photo URL:", user.photoURL);
        console.log("Phone Number:", user.phoneNumber);
        console.log(CurrentUserStatus.UserRole)
      } else {
        console.log("No user is signed in.");
      }
    });


    const db = getFirestore(); // Initialize Firestore

    
    // Call this when you want to store user info
    function addUserDataToFirestore(event) {
      event.preventDefault()
      onAuthStateChanged(auth, async (user) => {
        const BioVal = document.getElementById('bio').value
        const Name = document.getElementById('name').value
        const City = document.getElementById('place').value
        const role = document.getElementById('Role').value
        const { latitude, longitude } = await getCurrentLocation();

        

        if (user) {
          const userId = user.uid;
    
          try {
            // Set the document in 'users' collection named as userId
            await setDoc(doc(db, "users", userId), {
              bio: BioVal,
              city:City,
              created_time:serverTimestamp(),
              display_name:Name,
              email: user.email,
              latitude:latitude,
              longitude:longitude,
              role:role,
              uid:userId,
              updatedAt:0,
              
            });
    
            console.log("User data saved successfully!");
          } catch (error) {
            console.error("Error writing document: ", error);
          }
        } else {
          console.log("No user is signed in.");
        }
      });
    }

   async  function getCurrentLocation() {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            resolve({
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            });
          },
          (error) => {
            reject(error);
          }
        );
      });
    }
    
  const dumb = document.getElementById('SubmitProfile')
  dumb.addEventListener('click',addUserDataToFirestore)



  