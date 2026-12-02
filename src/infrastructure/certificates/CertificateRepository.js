import { doc, getDoc, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";
import { firebaseAuthService } from "../auth/FirebaseAuthService.js";

const LOCAL_KEY = "fisic-web:certificates";

function readLocal() {
  try {
    if (typeof window === "undefined" || !window.localStorage) return [];
    const raw = window.localStorage.getItem(LOCAL_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    return [];
  }
}

function writeLocal(list) {
  try {
    if (typeof window === "undefined" || !window.localStorage) return;
    window.localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  } catch (_error) {
    // Almacenamiento local no disponible
  }
}

export class CertificateRepository {
  async save(certificate) {
    const list = readLocal();
    const next = [...list.filter((c) => c.code !== certificate.code), certificate];
    writeLocal(next);

    const user = firebaseAuthService.getCurrentUser();
    if (isFirebaseConfigured && user && certificate.uid === user.uid) {
      await setDoc(doc(db, "certificates", certificate.code), certificate, { merge: true });
    }

    return certificate;
  }

  async findByCode(code) {
    const local = readLocal().find((c) => c.code === code && c.passed === true);
    if (local) return local;

    if (!isFirebaseConfigured) return null;

    const snapshot = await getDoc(doc(db, "certificates", code));
    if (!snapshot.exists()) return null;
    const data = snapshot.data();
    return data && data.passed === true ? data : null;
  }
}

export default CertificateRepository;
