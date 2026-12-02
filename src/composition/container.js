import { FirestoreCommentRepository } from "../infrastructure/firestore/FirestoreCommentRepository.js";
import { FirestoreUserProfileRepository } from "../infrastructure/firestore/FirestoreUserProfileRepository.js";
import { LocalStorageHistoryRepository } from "../infrastructure/storage/LocalStorageHistoryRepository.js";
import { FormspreeContactSender } from "../infrastructure/contact/FormspreeContactSender.js";
import { firebaseAuthService } from "../infrastructure/auth/FirebaseAuthService.js";
import { driveVideoService } from "../infrastructure/videos/DriveVideoService.js";
import { InMemoryQuizRepository } from "../infrastructure/quiz/InMemoryQuizRepository.js";
import { FirestoreLessonProgressRepository } from "../infrastructure/lesson/FirestoreLessonProgressRepository.js";
import { LocalStorageLessonProgressRepository } from "../infrastructure/lesson/LocalStorageLessonProgressRepository.js";

import { GetComments } from "../application/comments/GetComments.js";
import { SubmitComment } from "../application/comments/SubmitComment.js";
import { GetCalculationHistory } from "../application/history/GetCalculationHistory.js";
import { RecordCalculation } from "../application/history/RecordCalculation.js";
import { ClearCalculationHistory } from "../application/history/ClearCalculationHistory.js";
import { SubmitContactMessage } from "../application/contact/SubmitContactMessage.js";
import { GetUserProfile } from "../application/profile/GetUserProfile.js";
import { UpdateUserProfile } from "../application/profile/UpdateUserProfile.js";
import { SearchContent } from "../application/catalog/SearchContent.js";
import { GetQuizForLesson } from "../application/quiz/GetQuizForLesson.js";

const commentRepository = new FirestoreCommentRepository();
const userProfileRepository = new FirestoreUserProfileRepository();
const historyRepository = new LocalStorageHistoryRepository();
const contactSender = new FormspreeContactSender();
const authService = firebaseAuthService;
const videoService = driveVideoService;
const quizRepository = new InMemoryQuizRepository();
const firestoreLessonProgressRepository = new FirestoreLessonProgressRepository();
const localStorageLessonProgressRepository = new LocalStorageLessonProgressRepository();

export const container = {
  // Adaptadores (solo se usan para inyectarlos en los casos de uso)
  commentRepository,
  userProfileRepository,
  historyRepository,
  contactSender,
  authService,
  driveVideoService: videoService,
  quizRepository,
  firestoreLessonProgressRepository,
  localStorageLessonProgressRepository,

  // Casos de uso
  getComments: new GetComments({ commentRepository }),
  submitComment: new SubmitComment({ commentRepository }),
  getCalculationHistory: new GetCalculationHistory({ historyRepository }),
  recordCalculation: new RecordCalculation({ historyRepository }),
  clearCalculationHistory: new ClearCalculationHistory({ historyRepository }),
  submitContactMessage: new SubmitContactMessage({ contactSender }),
  getUserProfile: new GetUserProfile({ userProfileRepository }),
  updateUserProfile: new UpdateUserProfile({ userProfileRepository }),
  searchContent: new SearchContent(),

  getQuizForLesson: new GetQuizForLesson({ quizRepository }),

  // Configuración derivada para la UI
  isContactConfigured: contactSender.isConfigured(),
};

export default container;
