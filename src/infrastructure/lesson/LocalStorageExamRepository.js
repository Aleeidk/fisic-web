import { ExamAttempt } from "../../domain/finalExam/index.js";

const PREFIX = "fisic-web:exam-attempt:";

const getDefaultStorage = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch (_error) {
    // Acceso a localStorage bloqueado
  }
  return null;
};

export class LocalStorageExamRepository {
  constructor(storage = getDefaultStorage(), prefix = PREFIX) {
    this.storage = storage;
    this.prefix = prefix;
    this.memory = {};
  }

  key() {
    return this.prefix;
  }

  readAll() {
    const key = this.key();

    if (!this.storage) {
      return { ...this.memory[key] };
    }

    try {
      const raw = this.storage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_error) {
      return {};
    }
  }

  writeAll(map) {
    if (!this.storage) {
      this.memory[this.key()] = { ...map };
      return;
    }
    this.storage.setItem(this.key(), JSON.stringify(map));
  }

  async saveAttempt(attempt) {
    const all = this.readAll();
    all[attempt.id] = {
      id: attempt.id,
      lessonId: attempt.lessonId,
      startedAt: attempt.startedAt,
      completedAt: attempt.completedAt,
      score: attempt.score,
      answers: attempt.answers,
      grade: attempt.grade,
      status: attempt.status,
    };
    this.writeAll(all);

    return attempt;
  }

  async findAttempt(attemptId) {
    const all = this.readAll();
    const entry = all[attemptId];

    if (!entry) {
      return null;
    }

    return new ExamAttempt({
      id: entry.id,
      lessonId: entry.lessonId,
      startedAt: entry.startedAt,
      completedAt: entry.completedAt,
      score: entry.score,
      answers: entry.answers,
      grade: entry.grade,
      status: entry.status,
    });
  }

  async getLastAttempt() {
    const attempts = await this.listAttempts();

    if (attempts.length === 0) {
      return null;
    }

    // El intento más reciente por fecha de inicio.
    return attempts.reduce((latest, attempt) =>
      new Date(attempt.startedAt) > new Date(latest.startedAt) ? attempt : latest
    );
  }

  async listAttempts() {
    const all = this.readAll();
    return Object.keys(all).map((id) => {
      const entry = all[id];
      return new ExamAttempt({
        id: entry.id,
        lessonId: entry.lessonId,
        startedAt: entry.startedAt,
        completedAt: entry.completedAt,
        score: entry.score,
        answers: entry.answers,
        grade: entry.grade,
        status: entry.status,
      });
    });
  }
}

export default LocalStorageExamRepository;