// ===== LOGIN PAGE =====
const el = id => document.getElementById(id);
let signup = false;

function setMode(isNew) {
  signup = isNew;
  el("title").textContent = isNew ? "Create account" : "Log in";
  el("go").textContent = isNew ? "Create account" : "Log in";
  el("switch").textContent = isNew ? "I already have an account" : "Create a new account";
  el("uname").hidden = !isNew;
  el("uname").required = isNew;
  el("forgot").hidden = isNew;
  el("pass").autocomplete = isNew ? "new-password" : "current-password";
  el("msg").textContent = "";
}

function drawAccount(user) {
  el("login").hidden = !!user;
  el("me").hidden = !user;
  if (user) {
    el("title").textContent = "My account";
    el("who").textContent = (user.displayName ? user.displayName + ", " : "") + user.email;
  } else setMode(signup);
}

const ERRORS = {
  "auth/email-already-in-use": "This email already has an account. Log in instead.",
  "auth/invalid-email": "Check the email address.",
  "auth/weak-password": "Use a password with at least 6 characters.",
  "auth/invalid-credential": "The email or password is wrong.",
  "auth/wrong-password": "The email or password is wrong.",
  "auth/user-not-found": "The email or password is wrong.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
  "auth/network-request-failed": "Check your internet connection and try again."
};
const fail = e => el("msg").textContent = ERRORS[e.code] || "That did not work. Please try again.";

el("login").onsubmit = async e => {
  e.preventDefault();
  el("go").disabled = true;
  el("msg").textContent = "Please wait…";
  try {
    const email = el("email").value.trim(), pass = el("pass").value;
    if (signup) {
      const { user } = await auth.createUserWithEmailAndPassword(email, pass);
      await user.updateProfile({ displayName: el("uname").value.trim() });
      showUser(auth.currentUser);
    } else await auth.signInWithEmailAndPassword(email, pass);
    el("login").reset();
    el("msg").textContent = "";
  } catch (err) { fail(err); }
  el("go").disabled = false;
};

el("switch").onclick = () => setMode(!signup);
el("forgot").onclick = async () => {
  const email = el("email").value.trim();
  if (!email) return el("msg").textContent = "Type your email first.";
  try {
    await auth.sendPasswordResetEmail(email);
    el("msg").textContent = "If this email has an account, a reset link has been sent.";
  } catch (err) { fail(err); }
};
el("out").onclick = () => { signup = false; auth.signOut().catch(fail); };

setMode(false);
if (!auth) {
  el("go").disabled = el("forgot").disabled = true;
  el("msg").textContent = "Login is not available yet.";
}
