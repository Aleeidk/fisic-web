import { lessonsTranscript } from "./lessonTranscripts.js";

export class TranscriptRepository {
  constructor(transcripts = lessonsTranscript) {
    this.lessonsTranscript = transcripts;
  }

  getTranscript(lessonId) {
    const transcriptData = this.lessonsTranscript[lessonId];
    if (!transcriptData) {
      return { lessonId, segments: [] };
    }
    return {
      lessonId: transcriptData.lessonId,
      segments: transcriptData.segments.map((s) => ({
        start: s.start,
        end: s.end,
        text: s.text,
      })),
    };
  }
}

export const transcriptRepository = new TranscriptRepository();