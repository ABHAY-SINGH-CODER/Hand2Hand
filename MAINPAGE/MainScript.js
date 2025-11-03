
     
     // DOM elements
     const profileBtn = document.getElementById('profileBtn');
     const closeBtn = document.getElementById('closeBtn');
     const profileSidebar = document.getElementById('profileSidebar');
     const contentWrapper = document.getElementById('contentWrapper');
     const overlay = document.getElementById('overlay');
     const hamburgerBtn = document.getElementById('hamburgerBtn');
     const mobileNav = document.getElementById('mobileNav');
     const mobileNavClose = document.getElementById('mobileNavClose');

     // Open profile sidebar
     profileBtn.addEventListener('click', () => {
         profileSidebar.classList.add('open');
         overlay.classList.add('active');
         contentWrapper.classList.add('blurred');
         
         // Close mobile nav if open
         mobileNav.classList.remove('open');
     });

     // Close profile sidebar
     closeBtn.addEventListener('click', closeProfile);
     overlay.addEventListener('click', closeProfile);

     function closeProfile() {
         profileSidebar.classList.remove('open');
         overlay.classList.remove('active');
         contentWrapper.classList.remove('blurred');
     }

     // Mobile navigation
     hamburgerBtn.addEventListener('click', () => {
         mobileNav.classList.add('open');
         overlay.classList.add('active');
         contentWrapper.classList.add('blurred');
         
         // Close profile sidebar if open
         profileSidebar.classList.remove('open');
     });

     mobileNavClose.addEventListener('click', closeMobileNav);
     overlay.addEventListener('click', closeMobileNav);

     function closeMobileNav() {
         mobileNav.classList.remove('open');
         if (!profileSidebar.classList.contains('open')) {
             overlay.classList.remove('active');
             contentWrapper.classList.remove('blurred');
         }
     }

     // Handle window resize
     window.addEventListener('resize', () => {
         if (window.innerWidth > 768 && mobileNav.classList.contains('open')) {
             closeMobileNav();
         }
     });



     //FireBase Integration and Other Function

     /* This will help to store data authentication */

//This to initialize the firebase to the project 



 



import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getFirestore, doc, getDoc ,query,getDocs,where,collection} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js"
import { getAuth,onAuthStateChanged,signOut   } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js"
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



//To connect to authentication part of the firebase


const auth = getAuth(app)
const user = JSON.parse(localStorage.getItem("user"))

const db = getFirestore(); 

let docSnap = null
const getDataById = async () => {
    const docRef = doc(db, "users", `${user.uid}`); // collection and doc ID
    docSnap = await getDoc(docRef);
  
 
   };
  
   getDataById();
  

  function RenderInfo(){
   
  
    let info = document.getElementById('ProfileInfo')
    let r = document.getElementById('profileBtn')

    info.innerHTML = `  <div class="profile-avatar">👤</div>
            <div class="profile-name">${docSnap.data().display_name}</div>
            <div class="profile-email">${docSnap.data().email}</div>`
   
    r.innerHTML = `   <div class="avatar">👤</div>
                <span>${docSnap.data().display_name}</span>`
               
  }

  

  setTimeout(RenderInfo, 1000); 
   
  
 const  userId = user.uid;
  
  // Fetch donations
  async function fetchAndRenderDonations() {
    const container = document.getElementById('donations-container');
    container.innerHTML = '';
  
    try {
      const q = query(collection(db, "donations"), where("userId", "==", userId));
      const snapshot = await getDocs(q);
  
      if (snapshot.empty) {
        container.innerHTML = '<p>No donations found.</p>';
        return;
      }
  
      snapshot.forEach(doc => {
        const data = doc.data();
        const time = data.timestamp?.toDate?.() ?? new Date();
        const dateStr = time.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
        const timeStr = time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
       
        const card = document.createElement('div');
        const r = (data.amount) ? 'accepted ' : 'Pending'
        card.className = 'donation-card';
        card.innerHTML = `
        
          <div class="donation-header">
            <h3>${data.itemType ||data.foodType||'Cash'}</h3>
            <span class="status ${data.status || r}">${data.status ||r}</span>
          </div>
          <div class="donation-body">
            <p><strong>Quantity:</strong> ${data.quantity || data.amount|| 0}</p>
            <p><strong>Description:</strong> ${data.description || 'No description'}</p>
            <p><strong>Date:</strong> ${dateStr}</p>
            <p><strong>Time:</strong> ${timeStr}</p>
          </div>
        `;
        container.appendChild(card);
      });
    } catch (err) {
      console.error("Error fetching donations:", err);
      container.innerHTML = '<p>Failed to load donations. Try again later.</p>';
    }
  }
  
  document.addEventListener('DOMContentLoaded', fetchAndRenderDonations);

  async function LogOUT(){
    await auth.signOut()
    localStorage.clear()
    window.location.replace ("../Login.html");

  }

  window.LogOUT = LogOUT