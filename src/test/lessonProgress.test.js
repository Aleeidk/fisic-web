import { LessonProgress } from "../domain/lesson/LessonProgress.js";
import { RecordLessonVisit } from "../application/lesson/RecordLessonVisit.js";
import { MarkLessonComplete } from "../application/lesson/MarkLessonComplete.js";
import { GetUserProgress } from "../application/lesson/GetUserProgress.js";

test("LessonProgress exige una lección asociada", () => {
  expect(() => new LessonProgress({ lessonId: null })).toThrow("El progreso de la lección no tiene identificador.");
});

test("RecordLessonVisit registra la visita conservando el estado", async () => {
  const repository = {
    findByLessonId: jest.fn().mockResolvedValue(
      new LessonProgress({ lessonId: "cinematica", completed: true, lastVisitedAt: "2026-01-01T00:00:00.000Z" })
    ),
    save: jest.fn().mockImplementation(async (progress) => progress),
  };
  const useCase = new RecordLessonVisit({ lessonProgressRepository: repository });

  const result = await useCase.execute({ lessonId: "cinematica" });

  expect(repository.findByLessonId).toHaveBeenCalledWith("cinematica");
  expect(result.completed).toBe(true);
  expect(result.lastVisitedAt).toBeTruthy();
});

test("MarkLessonComplete marca la lección como completada", async () => {
  const repository = {
    findByLessonId: jest.fn().mockResolvedValue(null),
    save: jest.fn().mockImplementation(async (progress) => progress),
  };
  const useCase = new MarkLessonComplete({ lessonProgressRepository: repository });

  const result = await useCase.execute({ lessonId: "dinamica" });

  expect(result.completed).toBe(true);
});

test("GetUserProgress calcula las lecciones completadas y la última visita", async () => {
  const repository = {
    list: jest.fn().mockResolvedValue([
      new LessonProgress({ lessonId: "cinematica", completed: true, lastVisitedAt: "2026-01-01T00:00:00.000Z" }),
      new LessonProgress({ lessonId: "dinamica", completed: false, lastVisitedAt: "2026-01-02T00:00:00.000Z" }),
    ]),
  };
  const useCase = new GetUserProgress({ lessonProgressRepository: repository });

  const result = await useCase.execute();

  expect(result.completedLessonIds).toEqual(["cinematica"]);
  expect(result.lastVisitedLessonId).toBe("dinamica");
});
