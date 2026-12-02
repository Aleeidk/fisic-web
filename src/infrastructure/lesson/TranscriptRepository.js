export class TranscriptRepository {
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