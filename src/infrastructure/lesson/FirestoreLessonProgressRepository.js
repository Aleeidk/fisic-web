import { collection, doc, getDoc, getDocs, setDoc } from "firebase/firestore";
import { LessonProgress } from "../../domain/lesson/LessonProgress.js";
import { LessonProgressRepository } from "../../domain/lesson/LessonProgressRepository.js";
import { DomainError } from "../../domain/errors/DomainError.js";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";
import { firebaseAuthService } from "../auth/FirebaseAuthService.js";

const USERS_COLLECTION = "users";
const LESSON_PROGRESS_COLLECTION = "lessonProgress";

export class FirestoreLessonProgressRepository extends LessonProgressRepository {
  getOwnerId() {
    const user = firebaseAuthService.getCurrentUser();
    return user ? user.uid : null;
  }

  async save(progress) {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      throw new DomainError(
        "firebase-not-configured",
        "El progreso de lecciones no está disponible: Firebase no está configurado."
      );
    }

    const progressRef = doc(
      db,
      USERS_COLLECTION,
      ownerId,
      LESSON_PROGRESS_COLLECTION,
      progress.lessonId
    );

    await setDoc(
      progressRef,
      {
        completed: progress.completed,
        lastVisitedAt: progress.lastVisitedAt,
      },
      { merge: true }
    );

    return progress;
  }

  async findByLessonId(lessonId) {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      return null;
    }

    const snapshot = await getDoc(
      doc(db, USERS_COLLECTION, ownerId, LESSON_PROGRESS_COLLECTION, lessonId)
    );

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();

    return new LessonProgress({
      lessonId,
      completed: data.completed === true,
      lastVisitedAt: data.lastVisitedAt || null,
    });
  }

  async list() {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      return [];
    }

    const snapshot = await getDocs(
      collection(db, USERS_COLLECTION, ownerId, LESSON_PROGRESS_COLLECTION)
    );

    return snapshot.docs.map((document) => {
      const data = document.data();

      return new LessonProgress({
        lessonId: document.id,
        completed: data.completed === true,
        lastVisitedAt: data.lastVisitedAt || null,
      });
    });
  }
}

export default FirestoreLessonProgressRepository;
