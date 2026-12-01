import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
};

const hasValue = (value) => typeof value === "string" && value.trim() !== "";

export const isFirebaseConfigured =
  hasValue(import.meta.env.VITE_FIREBASE_API_KEY) &&
  hasValue(import.meta.env.VITE_FIREBASE_AUTH_DOMAIN) &&
  hasValue(import.meta.env.VITE_FIREBASE_PROJECT_ID) &&
  hasValue(import.meta.env.VITE_FIREBASE_APP_ID);

// Fallback config keeps Firebase modules importable (and the rest of the app
// working) even when the environment variables are missing. No network auth
// calls should be made while `isFirebaseConfigured` is false.
const safeConfig = isFirebaseConfigured
  ? firebaseConfig
  : {
      apiKey: "placeholder-api-key",
      authDomain: "placeholder.firebaseapp.com",
      projectId: "placeholder",
      storageBucket: "placeholder.appspot.com",
      messagingSenderId: "000000000000",
      appId: "1:000000000000:web:placeholder",
    };

const app = initializeApp(safeConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
export default app;
