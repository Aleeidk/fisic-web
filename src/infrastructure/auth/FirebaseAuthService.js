import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { DomainError } from "../../domain/errors/DomainError.js";
import { auth, isFirebaseConfigured } from "../firebase/firebaseClient.js";

/**
 * Única fuente de verdad de la sesión. Envuelve Firebase Auth y respeta la
 * guarda `isFirebaseConfigured` para no llamar a la red cuando falta configurar.
 */
export class FirebaseAuthService {
  constructor(authInstance = auth, configured = isFirebaseConfigured) {
    this.auth = configured ? authInstance : null;
    this.isConfigured = configured;
  }

  getCurrentUser() {
    return this.auth?.currentUser ?? null;
  }

  subscribe(callback) {
    if (!this.auth) {
      callback(null);
      return () => {};
    }

    return onAuthStateChanged(this.auth, callback);
  }

  requireConfigured() {
    if (!this.auth) {
      throw new DomainError(
        "auth-not-configured",
        "Autenticación no configurada. Define las variables de entorno de Firebase."
      );
    }
  }

  async signIn(email, password) {
    this.requireConfigured();
    const credential = await signInWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async signInWithGoogle() {
    this.requireConfigured();
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(this.auth, provider);
    return credential.user;
  }

  async register(email, password) {
    this.requireConfigured();
    const credential = await createUserWithEmailAndPassword(this.auth, email, password);
    return credential.user;
  }

  async resetPassword(email) {
    this.requireConfigured();
    await sendPasswordResetEmail(this.auth, email);
  }

  async signOut() {
    if (!this.auth) {
      return;
    }
    await signOut(this.auth);
  }

  async updateDisplayName(displayName) {
    this.requireConfigured();
    const user = this.auth.currentUser;

    if (!user) {
      throw new DomainError("auth-without-user", "No hay una sesión activa.");
    }

    await updateProfile(user, { displayName });
    return user;
  }
}

export const firebaseAuthService = new FirebaseAuthService();

export default FirebaseAuthService;
