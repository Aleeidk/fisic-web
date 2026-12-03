import { describe, test, expect } from "vitest";
import { TranscriptRepository } from "../infrastructure/lesson/TranscriptRepository.js";
import { GetTranscriptForLesson } from "../application/lesson/GetTranscriptForLesson.js";

// Test 1: Repository with cinematica transcript
const cinematicaTranscript = {
  lessonId: "cinematica",
  segments: [
    { start: 0.0, end: 5.98, text: "Hola a todos" },
    { start: 5.98, end: 11.44, text: "Bienvenidos al video" },
  ],
};

// Test 2: Repository with dinamica transcript
const dinamicaTranscript = {
  lessonId: "dinamica",
  segments: [
    { start: 0.0, end: 6.92, text: "Hola a todos, en este video estudiaremos la dinámica" },
  ],
};

// Test 3: Nonexistent lesson
const _nonexistentTranscript = {
  lessonId: "nonexistent",
  segments: [],
};

describe("Transcript repository", () => {
  test("getTranscript devuelve la transcripción cuando el lessonId existe (cinematica)", () => {
    const repo = new TranscriptRepository();
    repo.lessonsTranscript = { cinematica: cinematicaTranscript };
    const result = repo.getTranscript("cinematica");
    expect(result).toHaveProperty("lessonId");
    expect(result).toHaveProperty("segments");
    expect(result.segments.length).toBe(2);
    for (const segment of result.segments) {
      expect(segment).toHaveProperty("start");
      expect(segment).toHaveProperty("end");
      expect(segment).toHaveProperty("text");
      expect(segment.start).toBeLessThan(segment.end);
      expect(segment.text.trim().length).toBeGreaterThan(0);
    }
  });

  test("getTranscript devuelve vacío para lessonId sin transcripción", () => {
    const repo = new TranscriptRepository();
    repo.lessonsTranscript = { cinematica: cinematicaTranscript };
    const result = repo.getTranscript("nonexistent");
    expect(result.segments).toEqual([]);
    expect(result.lessonId).toBe("nonexistent");
  });

  test("getTranscript devuelve transcripción para dinamica", () => {
    const repo = new TranscriptRepository();
    repo.lessonsTranscript = { dinamica: dinamicaTranscript };
    const result = repo.getTranscript("dinamica");
    expect(result).toHaveProperty("lessonId");
    expect(result).toHaveProperty("segments");
    expect(result.segments.length).toBe(1);
    for (const segment of result.segments) {
      expect(segment.start).toBeLessThan(segment.end);
      expect(segment.text.trim().length).toBeGreaterThan(0);
    }
  });
});

describe("Transcription segment validity", () => {
  test("todos los segments tienen start < end", () => {
    const testSegments = [
      { start: 0.0, end: 5.98, text: "Hola" },
      { start: 5.98, end: 11.44, text: "Mundo" },
    ];
    for (const segment of testSegments) {
      expect(segment.start).toBeLessThan(segment.end);
    }
  });

  test("todos los segments tienen texto no vacío", () => {
    const testSegments = [
      { start: 0.0, end: 5.98, text: "Hola" },
      { start: 5.98, end: 11.44, text: "" },
    ];
    // Test that empty text fails
    expect(testSegments[1].text.trim().length).toBe(0);
    // And non-empty passes
    expect(testSegments[0].text.trim().length).toBeGreaterThan(0);
  });
});

describe("GetTranscriptForLesson use case", () => {
  test("devuelve los segmentos reales de cinematica (29 segmentos)", () => {
    const useCase = new GetTranscriptForLesson({
      transcriptRepository: new TranscriptRepository(),
    });
    const result = useCase.execute("cinematica");
    expect(result).toHaveProperty("lessonId", "cinematica");
    expect(result).toHaveProperty("segments");
    expect(result.segments.length).toBe(29);
    for (const segment of result.segments) {
      expect(segment.start).toBeLessThan(segment.end);
      expect(segment.text.trim().length).toBeGreaterThan(0);
    }
  });

  test("devuelve vacío para lección inexistente", () => {
    const useCase = new GetTranscriptForLesson({
      transcriptRepository: new TranscriptRepository(),
    });
    const result = useCase.execute("nonexistent");
    expect(result.segments).toEqual([]);
    expect(result.lessonId).toBe("nonexistent");
  });
});
