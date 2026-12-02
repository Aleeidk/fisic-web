import { collection, doc, getDoc, getDocs, setDoc, query, where } from "firebase/firestore";
import { ExamAttempt } from "../../domain/finalExam/index.js";
import { DomainError } from "../../domain/errors/DomainError.js";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";
import { firebaseAuthService } from "../auth/FirebaseAuthService.js";

const USERS_COLLECTION = "users";
const EXAM_ATTEMPTS_COLLECTION = "examAttempts";

export class FirestoreExamRepository {
  getOwnerId() {
    const user = firebaseAuthService.getCurrentUser();
    return user ? user.uid : null;
  }

  async saveAttempt(attempt) {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      throw new DomainError(
        "firebase-not-configured",
        "El examen no está disponible: Firebase no está configurado."
      );
    }

    const attemptRef = doc(
      db,
      USERS_COLLECTION,
      ownerId,
      EXAM_ATTEMPTS_COLLECTION,
      attempt.id
    );

    await setDoc(
      attemptRef,
      {
        id: attempt.id,
        lessonId: attempt.lessonId,
        startedAt: attempt.startedAt,
        completedAt: attempt.completedAt,
        score: attempt.score,
        answers: attempt.answers,
        grade: attempt.grade,
        status: attempt.status,
      },
      { merge: true }
    );

    return attempt;
  }

  async findAttempt(attemptId) {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      return null;
    }

    const snapshot = await getDoc(
      doc(db, USERS_COLLECTION, ownerId, EXAM_ATTEMPTS_COLLECTION, attemptId)
    );

    if (!snapshot.exists()) {
      return null;
    }

    const data = snapshot.data();

    return new ExamAttempt({
      id: data.id,
      lessonId: data.lessonId,
      startedAt: data.startedAt,
      completedAt: data.completedAt,
      score: data.score,
      answers: data.answers,
      grade: data.grade,
      status: data.status,
    });
  }

  async listAttempts() {
    const ownerId = this.getOwnerId();

    if (!isFirebaseConfigured || !ownerId) {
      return [];
    }

    const q = query(
      collection(db, USERS_COLLECTION, ownerId, EXAM_ATTEMPTS_COLLECTION),
      where("status", "==", "completed")
    );

    const snapshot = await getDocs(q);

    return snapshot.docs.map((document) => {
      const data = document.data();

      return new ExamAttempt({
        id: data.id,
        lessonId: data.lessonId,
        startedAt: data.startedAt,
        completedAt: data.completedAt,
        score: data.score,
        answers: data.answers,
        grade: data.grade,
        status: data.status,
      });
    });
  }
}

export default FirestoreExamRepository;