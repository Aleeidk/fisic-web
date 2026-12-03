import { doc, getDoc, setDoc } from "firebase/firestore";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";
import { firebaseAuthService } from "../auth/FirebaseAuthService.js";
import { DomainError } from "../../domain/errors/DomainError.js";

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
    // Control de colisiones: un código ya guardado no se sobrescribe.
    // Con crypto.randomUUID() la colisión es prácticamente imposible,
    // pero si ocurriera, el llamador (FinalExam) ya captura el error.
    const existing = await this.findByCode(certificate.code);
    if (existing) {
      throw new DomainError(
        "certificate-code-collision",
        "El código del certificado ya existe."
      );
    }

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
