import { FirestoreCommentRepository } from "../infrastructure/firestore/FirestoreCommentRepository.js";
import { FirestoreUserProfileRepository } from "../infrastructure/firestore/FirestoreUserProfileRepository.js";
import { LocalStorageHistoryRepository } from "../infrastructure/storage/LocalStorageHistoryRepository.js";
import { FormspreeContactSender } from "../infrastructure/contact/FormspreeContactSender.js";
import { firebaseAuthService } from "../infrastructure/auth/FirebaseAuthService.js";
import { driveVideoService } from "../infrastructure/videos/DriveVideoService.js";
import { InMemoryQuizRepository } from "../infrastructure/quiz/InMemoryQuizRepository.js";
import { FirestoreLessonProgressRepository } from "../infrastructure/lesson/FirestoreLessonProgressRepository.js";
import { LocalStorageLessonProgressRepository } from "../infrastructure/lesson/LocalStorageLessonProgressRepository.js";
import { FirestoreExamRepository } from "../infrastructure/lesson/FirestoreExamRepository.js";
import { LocalStorageExamRepository } from "../infrastructure/lesson/LocalStorageExamRepository.js";
import { TranscriptRepository } from "../infrastructure/lesson/TranscriptRepository.js";
import { CertificateRepository } from "../infrastructure/certificates/CertificateRepository.js";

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
import { GetLearningPath } from "../application/learningPath/GetLearningPath.js";
import { GetTranscriptForLesson } from "../application/lesson/GetTranscriptForLesson.js";
import { GenerateCertificate } from "../application/certificate/GenerateCertificate.js";
import { VerifyCertificate } from "../application/certificate/VerifyCertificate.js";

const commentRepository = new FirestoreCommentRepository();
const userProfileRepository = new FirestoreUserProfileRepository();
const historyRepository = new LocalStorageHistoryRepository();
const contactSender = new FormspreeContactSender();
const authService = firebaseAuthService;
const videoService = driveVideoService;
const quizRepository = new InMemoryQuizRepository();
const firestoreLessonProgressRepository = new FirestoreLessonProgressRepository();
const localStorageLessonProgressRepository = new LocalStorageLessonProgressRepository();
const localStorageExamRepository = new LocalStorageExamRepository();
const firestoreExamRepository = new FirestoreExamRepository();
const certificateRepository = new CertificateRepository();
const transcriptRepository = new TranscriptRepository();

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
  localStorageExamRepository,
  firestoreExamRepository,
  certificateRepository,
  transcriptRepository,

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
  getLearningPath: new GetLearningPath(),
  getTranscriptForLesson: new GetTranscriptForLesson({ transcriptRepository }),

  // Casos de uso de certificado
  generateCertificate: new GenerateCertificate(),
  verifyCertificate: new VerifyCertificate({ certificateRepository }),

  // Configuración derivada para la UI
  isContactConfigured: contactSender.isConfigured(),
};

export default container;
