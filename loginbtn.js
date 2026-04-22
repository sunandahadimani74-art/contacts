import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBtORIqxMYRPvEBe6QHGHAkIaXi8QWzUPk",
  authDomain: "contact-system-55465.firebaseapp.com",
  projectId: "contact-system-55465",
  appId: "1:167331915602:web:216ab319132ed37082bc8b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const userInfo = document.getElementById("userInfo");

loginBtn.onclick = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // ✅ Save user
    localStorage.setItem("user", JSON.stringify(user));

    // ✅ Send token to backend
    const token = await user.getIdToken();

    await fetch("/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ token })
    });

    // ✅ Show popup
    alert("Successfully logged in to Google");

    // ✅ Redirect to contacts page
    window.location.href = "contacts.html";

  } catch (error) {
    alert(error.message);
  }
};

// logoutBtn.onclick = () => {
//   signOut(auth).then(() => {
//     userInfo.innerHTML = "";
//     loginBtn.style.display = "inline";
//     logoutBtn.style.display = "none";
//   });
// };