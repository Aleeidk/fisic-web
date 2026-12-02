import { LessonProgress } from "../../domain/lesson/LessonProgress.js";
import { LessonProgressRepository } from "../../domain/lesson/LessonProgressRepository.js";

const PREFIX = "fisic-web:lessonProgress:";
const ANONYMOUS_SCOPE = "anonymous";

const getDefaultStorage = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch (_error) {
    // Acceso a localStorage bloqueado (modo privado, etc.)
  }
  return null;
};

export class LocalStorageLessonProgressRepository extends LessonProgressRepository {
  constructor(storage = getDefaultStorage(), prefix = PREFIX, scope = ANONYMOUS_SCOPE) {
    super();
    this.storage = storage;
    this.prefix = prefix;
    this.scope = scope;
    this.memory = {};
  }

  key() {
    return `${this.prefix}${this.scope}`;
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
    const key = this.key();

    if (!this.storage) {
      this.memory[key] = { ...map };
      return;
    }

    this.storage.setItem(key, JSON.stringify(map));
  }

  async save(progress) {
    const all = this.readAll();
    all[progress.lessonId] = {
      completed: progress.completed,
      lastVisitedAt: progress.lastVisitedAt,
    };
    this.writeAll(all);

    return progress;
  }

  async findByLessonId(lessonId) {
    const all = this.readAll();
    const entry = all[lessonId];

    if (!entry) {
      return null;
    }

    return new LessonProgress({
      lessonId,
      completed: entry.completed === true,
      lastVisitedAt: entry.lastVisitedAt || null,
    });
  }

  async list() {
    const all = this.readAll();
    const progress = Object.keys(all)
      .filter((lessonId) => all[lessonId])
      .map((lessonId) => {
        const entry = all[lessonId];
        return new LessonProgress({
          lessonId,
          completed: entry.completed === true,
          lastVisitedAt: entry.lastVisitedAt || null,
        });
      });

    return progress;
  }
}

export default LocalStorageLessonProgressRepository;
