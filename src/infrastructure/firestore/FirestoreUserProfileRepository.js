import { doc, getDoc, setDoc } from "firebase/firestore";
import { UserProfileRepository } from "../../domain/profile/UserProfileRepository.js";
import { DomainError } from "../../domain/errors/DomainError.js";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";

const USERS_COLLECTION = "users";

export class FirestoreUserProfileRepository extends UserProfileRepository {
  async get(uid) {
    if (!isFirebaseConfigured || !uid) {
      return null;
    }

    const snapshot = await getDoc(doc(db, USERS_COLLECTION, uid));

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();
    return {
      uid,
      email: data.email || "",
      displayName: data.displayName || "",
    };
  }

  async save(profile) {
    if (!isFirebaseConfigured) {
      throw new DomainError(
        "firebase-not-configured",
        "El perfil no está disponible: Firebase no está configurado."
      );
    }

    await setDoc(
      doc(db, USERS_COLLECTION, profile.uid),
      {
        email: profile.email,
        displayName: profile.displayName,
      },
      { merge: true }
    );

    return {
      uid: profile.uid,
      email: profile.email,
      displayName: profile.displayName,
    };
  }
}

export default FirestoreUserProfileRepository;
