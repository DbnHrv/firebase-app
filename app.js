// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 🔥 YOUR Firebase configuration
const firebaseConfig = {
   apiKey: "AIzaSyCG3E0iuDnObqMJt9YsM8iJb7UtNyjuhY4",
  authDomain: "simpleproject-16194.firebaseapp.com",
  projectId: "simpleproject-16194",
  storageBucket: "simpleproject-16194.firebasestorage.app",
  messagingSenderId: "37799267660",
  appId: "1:37799267660:web:2d492f6c6480fb0af253e9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

//
// REGISTER USER
//
window.registerUser = async function () {
  const firstName = document.getElementById("firstName")?.value;
  const lastName = document.getElementById("lastName")?.value;
  const email = document.getElementById("email")?.value;
  const password = document.getElementById("password")?.value;

  if (!firstName || !lastName || !email || !password) {
    alert("Please fill in all fields");
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      firstName,
      lastName,
      email,
      createdAt: new Date()
    });

    alert("Registration successful!");
    window.location.href = "index.html";
  } catch (error) {
    alert(error.message);
  }
};

//
// LOGIN USER
//
window.loginUser = async function () {
  const email = document.getElementById("loginEmail")?.value;
  const password = document.getElementById("loginPassword")?.value;

  if (!email || !password) {
    alert("Email and password required");
    return;
  }

  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } catch (error) {
    alert(error.message);
  }
};

//
// AUTH STATE & DASHBOARD DATA
//
onAuthStateChanged(auth, async (user) => {
  const userInfo = document.getElementById("userInfo");

  if (user && userInfo) {
    const docRef = doc(db, "users", user.uid);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const data = docSnap.data();
      userInfo.innerHTML = `
        <p><strong>Name:</strong> ${data.firstName} ${data.lastName}</p>
        <p><strong>Email:</strong> ${data.email}</p>
      `;
    }
  }

  // Protect dashboard
  if (!user && window.location.pathname.includes("dashboard.html")) {
    window.location.href = "index.html";
  }
});

//
// LOGOUT USER
//
window.logoutUser = async function () {
  try {
    await signOut(auth);
    alert("Logged out successfully!");
    window.location.href = "index.html";
  } catch (error) {
    alert(error.message);
  }
};
