export function GetTranscriptForLesson({ lessonId }) {
  const transcript = {
    lessonId,
    segments: [],
  };
  return transcript;
}