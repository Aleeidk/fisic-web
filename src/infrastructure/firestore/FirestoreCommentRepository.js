import {
  addDoc,
  collection,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { CommentRepository } from "../../domain/comments/CommentRepository.js";
import { DomainError } from "../../domain/errors/DomainError.js";
import { db, isFirebaseConfigured } from "../firebase/firebaseClient.js";

const COLLECTION = "comments";

const toComment = (docSnapshot) => {
  const data = docSnapshot.data();
  const createdAt = data.createdAt?.toDate
    ? data.createdAt.toDate().toISOString()
    : data.createdAt || null;

  return {
    id: docSnapshot.id,
    authorName: data.authorName || "",
    avatarUrl: data.avatarUrl || "",
    text: data.text || "",
    createdAt,
  };
};

export class FirestoreCommentRepository extends CommentRepository {
  async list() {
    if (!isFirebaseConfigured) {
      return [];
    }

    const snapshot = await getDocs(
      query(collection(db, COLLECTION), orderBy("createdAt", "desc"))
    );

    return snapshot.docs.map(toComment);
  }

  async add(comment) {
    if (!isFirebaseConfigured) {
      throw new DomainError(
        "firebase-not-configured",
        "Los comentarios no están disponibles: Firebase no está configurado."
      );
    }

    const docRef = await addDoc(collection(db, COLLECTION), {
      authorName: comment.authorName,
      avatarUrl: comment.avatarUrl,
      text: comment.text,
      createdAt: serverTimestamp(),
    });

    return {
      id: docRef.id,
      authorName: comment.authorName,
      avatarUrl: comment.avatarUrl,
      text: comment.text,
      createdAt: comment.createdAt,
    };
  }
}

export default FirestoreCommentRepository;
