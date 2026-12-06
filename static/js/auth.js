import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";

function friendlyAuthError(err) {
  const code = err?.code || "";
  const map = {
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found for that email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/email-already-in-use": "An account with that email already exists.",
    "auth/weak-password": "Password should be at least 6 characters.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/popup-closed-by-user": "Google sign-in popup was closed before finishing.",
    "auth/unauthorized-domain":
      "This hostname is not authorized in Firebase Auth. Try opening http://localhost:8000 or add this domain in Firebase Console.",
  };
  return map[code] || err?.message || "Authentication failed.";
}

export class AuthController {
  constructor({
    overlayEl,
    tabSignInBtn,
    tabRegisterBtn,
    googleBtn,
    formEl,
    nameFieldEl,
    nameInputEl,
    emailInputEl,
    passwordInputEl,
    errorBoxEl,
    submitBtn,
    profileCardEl,
    avatarEl,
    userNameEl,
    userEmailEl,
    signOutBtn,
    onAuthenticated,
    onSignedOut,
  }) {
    this.overlayEl = overlayEl;
    this.tabSignInBtn = tabSignInBtn;
    this.tabRegisterBtn = tabRegisterBtn;
    this.googleBtn = googleBtn;
    this.formEl = formEl;
    this.nameFieldEl = nameFieldEl;
    this.nameInputEl = nameInputEl;
    this.emailInputEl = emailInputEl;
    this.passwordInputEl = passwordInputEl;
    this.errorBoxEl = errorBoxEl;
    this.submitBtn = submitBtn;
    this.profileCardEl = profileCardEl;
    this.avatarEl = avatarEl;
    this.userNameEl = userNameEl;
    this.userEmailEl = userEmailEl;
    this.signOutBtn = signOutBtn;
    this.onAuthenticated = onAuthenticated;
    this.onSignedOut = onSignedOut;

    this.mode = "login";
    this.enabled = false;
    this.auth = null;
    this.currentUser = null;
    this.googleProvider = new GoogleAuthProvider();
    this.googleProvider.setCustomParameters({ prompt: "select_account" });

    this._bindEvents();
  }

  _bindEvents() {
    this.tabSignInBtn.addEventListener("click", () => this.setMode("login"));
    this.tabRegisterBtn.addEventListener("click", () => this.setMode("register"));

    this.googleBtn.addEventListener("click", async () => {
      if (!this.auth) return;
      this.clearError();
      this._setBusy(true);
      try {
        await signInWithPopup(this.auth, this.googleProvider);
      } catch (err) {
        this.showError(friendlyAuthError(err));
      } finally {
        this._setBusy(false);
      }
    });

    this.formEl.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!this.auth) return;
      this.clearError();
      const email = this.emailInputEl.value.trim();
      const password = this.passwordInputEl.value;
      const name = this.nameInputEl.value.trim();

      this._setBusy(true);
      try {
        if (this.mode === "register") {
          const cred = await createUserWithEmailAndPassword(this.auth, email, password);
          if (name) {
            await updateProfile(cred.user, { displayName: name });
            this._renderProfile(cred.user);
          }
        } else {
          await signInWithEmailAndPassword(this.auth, email, password);
        }
      } catch (err) {
        this.showError(friendlyAuthError(err));
      } finally {
        this._setBusy(false);
      }
    });

    this.signOutBtn.addEventListener("click", async () => {
      if (!this.auth) return;
      await signOut(this.auth);
    });
  }

  setMode(mode) {
    this.mode = mode;
    const isReg = mode === "register";
    this.tabSignInBtn.classList.toggle("active", !isReg);
    this.tabRegisterBtn.classList.toggle("active", isReg);
    this.nameFieldEl.classList.toggle("hidden", !isReg);
    this.passwordInputEl.autocomplete = isReg ? "new-password" : "current-password";
    this.submitBtn.textContent = isReg ? "Create Account" : "Sign In";
    this.clearError();
  }

  _setBusy(busy) {
    this.googleBtn.disabled = busy;
    this.submitBtn.disabled = busy;
    this.submitBtn.textContent = busy
      ? "Please wait..."
      : this.mode === "register"
        ? "Create Account"
        : "Sign In";
  }

  showError(msg) {
    this.errorBoxEl.textContent = msg;
    this.errorBoxEl.classList.remove("hidden");
  }

  clearError() {
    this.errorBoxEl.textContent = "";
    this.errorBoxEl.classList.add("hidden");
  }

  _renderProfile(user) {
    if (!user) {
      this.profileCardEl.classList.add("hidden");
      return;
    }
    const displayName = user.displayName || user.email || "Learner";
    this.userNameEl.textContent = displayName;
    this.userEmailEl.textContent = user.email || "";
    if (user.photoURL) {
      this.avatarEl.innerHTML = `<img src="${user.photoURL}" alt="" referrerpolicy="no-referrer" />`;
    } else {
      this.avatarEl.textContent = displayName.charAt(0).toUpperCase();
    }
    this.profileCardEl.classList.remove("hidden");
  }

  async getIdToken() {
    if (!this.enabled || !this.currentUser) return null;
    return this.currentUser.getIdToken();
  }

  async apiFetch(url, options = {}) {
    const headers = new Headers(options.headers || {});
    if (this.enabled) {
      const token = await this.getIdToken();
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
    }
    return fetch(url, { ...options, headers });
  }

  async init() {
    const res = await fetch("/api/auth/config");
    const cfg = res.ok ? await res.json() : { enabled: false };
    this.enabled = Boolean(cfg.enabled && cfg.firebase);

    if (!this.enabled) {
      this.overlayEl.classList.add("hidden");
      this.profileCardEl.classList.add("hidden");
      if (this.onAuthenticated) await this.onAuthenticated(null);
      return;
    }

    // Firebase Auth authorizes "localhost" by default, not "127.0.0.1".
    if (window.location.hostname === "127.0.0.1") {
      const target = new URL(window.location.href);
      target.hostname = "localhost";
      window.location.replace(target.toString());
      return;
    }

    const fbApp = initializeApp(cfg.firebase);
    this.auth = getAuth(fbApp);

    onAuthStateChanged(this.auth, async (user) => {
      this.currentUser = user;
      if (user) {
        this.overlayEl.classList.add("hidden");
        this._renderProfile(user);
        this.clearError();
        if (this.onAuthenticated) await this.onAuthenticated(user);
      } else {
        this._renderProfile(null);
        this.overlayEl.classList.remove("hidden");
        if (this.onSignedOut) this.onSignedOut();
      }
    });
  }
}
