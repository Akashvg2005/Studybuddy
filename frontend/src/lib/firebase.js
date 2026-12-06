import { getApps, initializeApp } from "firebase/app";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";

let cachedAuth = null;

export function ensureFirebaseAuth(firebaseConfig) {
  if (!firebaseConfig) return null;
  if (cachedAuth) return cachedAuth;

  if (typeof window !== "undefined" && window.location.hostname === "127.0.0.1") {
    const target = new URL(window.location.href);
    target.hostname = "localhost";
    window.location.replace(target.toString());
    return null;
  }

  const fbApp = getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
  cachedAuth = getAuth(fbApp);
  return cachedAuth;
}

export function subscribeAuth(auth, callback) {
  if (!auth) return () => {};
  return onAuthStateChanged(auth, callback);
}

export async function signInEmail(auth, email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

export async function registerEmail(auth, name, email, password) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);
  if (name) {
    await updateProfile(cred.user, { displayName: name });
  }
  return cred.user;
}

export async function signInGoogle(auth) {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  return signInWithPopup(auth, provider);
}

export async function logoutUser(auth) {
  if (!auth) return;
  await signOut(auth);
}

export function mapAuthError(err) {
  const code = err?.code || "";
  const lookup = {
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found with that email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/email-already-in-use": "An account with that email already exists.",
    "auth/weak-password": "Password should be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/popup-closed-by-user": "Google sign-in popup was closed before completing.",
    "auth/unauthorized-domain":
      "This hostname is not authorized in Firebase Auth. Open localhost:8000 or your authorized domain.",
  };
  return lookup[code] || err?.message || "Authentication failed.";
}
