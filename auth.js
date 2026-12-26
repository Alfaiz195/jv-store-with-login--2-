// ===== LOGIN SETTINGS: paste your Firebase web app values inside the quotes =====
const FIREBASE = {
  apiKey: "AIzaSyCSygW4NZhI5qC8tg-GenItkciVX0TyLSc",
  authDomain: "ecoo-2d01e.firebaseapp.com",
  projectId: "ecoo-2d01e",
  appId: "1:1091322212066:web:3f46d130920d26344178bb"
};

// Passwords are stored and checked by Firebase, never by this site.
let auth = null;
if (FIREBASE.apiKey && window.firebase) {
  firebase.initializeApp(FIREBASE);
  auth = firebase.auth();
  auth.onAuthStateChanged(showUser);
}

function showUser(user) {
  const link = document.getElementById("account");
  if (link) link.textContent = user ? "My account" : "Log in";
  const name = document.getElementById("on"); // basket delivery form
  if (name && user && !name.value) name.value = user.displayName || "";
  if (window.drawAccount) drawAccount(user);
}
