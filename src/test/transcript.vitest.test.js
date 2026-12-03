import { describe, test, expect } from "vitest";
import { TranscriptRepository } from "../infrastructure/lesson/TranscriptRepository.js";
import { lessonsTranscript } from "../infrastructure/lesson/lessonTranscripts.js";
import { GetTranscriptForLesson } from "../application/lesson/GetTranscriptForLesson.js";

// Conteo real de segmentos por lección (los JSON de
// src/domain/transcript/lessons/): las 13 lecciones tienen transcripción.
const EXPECTED_SEGMENT_COUNTS = {
  cinematica: 26,
  dinamica: 34,
  energiaytrabajo: 42,
  cargaelectrica: 27,
  leydecoulomb: 25,
  potencialelectrico: 25,
  leydeohm: 25,
  conceptosfundamentales: 25,
  primeraley: 28,
  segundaley: 24,
  terceraley: 26,
  medicina: 29,
  tecnologia: 27,
};

describe("Transcript repository (datos reales)", () => {
  test("devuelve los segmentos reales de cada lección", () => {
    const repo = new TranscriptRepository();
    for (const [lessonId, count] of Object.entries(EXPECTED_SEGMENT_COUNTS)) {
      const result = repo.getTranscript(lessonId);
      expect(result.lessonId).toBe(lessonId);
      expect(result.segments).toHaveLength(count);
    }
  });

  test("todos los segmentos reales tienen start < end y texto no vacío", () => {
    const repo = new TranscriptRepository();
    for (const lessonId of Object.keys(EXPECTED_SEGMENT_COUNTS)) {
      const { segments } = repo.getTranscript(lessonId);
      for (const segment of segments) {
        expect(segment.start).toBeLessThan(segment.end);
        expect(segment.text.trim().length).toBeGreaterThan(0);
      }
    }
  });

  test("devuelve vacío para lección inexistente", () => {
    const repo = new TranscriptRepository();
    const result = repo.getTranscript("nonexistent");
    expect(result.segments).toEqual([]);
    expect(result.lessonId).toBe("nonexistent");
  });

  test("lessonsTranscript real cubre las 13 lecciones", () => {
    expect(Object.keys(lessonsTranscript).sort()).toEqual(
      Object.keys(EXPECTED_SEGMENT_COUNTS).sort()
    );
    for (const [lessonId, count] of Object.entries(EXPECTED_SEGMENT_COUNTS)) {
      expect(lessonsTranscript[lessonId].segments).toHaveLength(count);
    }
  });
});

describe("GetTranscriptForLesson use case", () => {
  test("devuelve los segmentos reales de cinematica (26 segmentos)", () => {
    const useCase = new GetTranscriptForLesson({
      transcriptRepository: new TranscriptRepository(),
    });
    const result = useCase.execute("cinematica");
    expect(result).toHaveProperty("lessonId", "cinematica");
    expect(result).toHaveProperty("segments");
    expect(result.segments.length).toBe(26);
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
