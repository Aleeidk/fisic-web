import { useState, useEffect, useCallback } from "react";
import { GetTranscriptForLesson } from "../../application/lesson/GetTranscriptForLesson.js";

export function useTranscript(lessonId) {
  const [transcript, setTranscript] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const loadTranscript = useCallback(() => {
    // GetTranscriptForLesson es una función simple (devuelve el
    // transcript directamente), no una clase con .execute().
    const t = GetTranscriptForLesson({ lessonId });
    setTranscript({
      lessonId: t.lessonId,
      segments: t.segments.map((s) => ({
        start: s.start,
        end: s.end,
        text: s.text,
      })),
      currentSegmentIndex: 0,
    });
  }, [lessonId]);

  useEffect(() => {
    loadTranscript();
  }, [loadTranscript]);

  const setCurrentTimeCallback = useCallback((time) => {
    setCurrentTime(time);
    if (transcript?.segments && transcript.segments.length > 0) {
      let closestIndex = 0;
      transcript.segments.forEach((s, i) => {
        if (time >= s.start && time <= s.end) {
          closestIndex = i;
        }
      });
      setTranscript((prev) =>
        prev && prev.currentSegmentIndex !== closestIndex
          ? { ...prev, currentSegmentIndex: closestIndex }
          : prev
      );
    }
  }, [transcript]);

  return {
    transcript,
    isPlaying,
    setIsPlaying,
    currentTime,
    setCurrentTime: setCurrentTimeCallback,
    refetch: loadTranscript,
  };
}

export default useTranscript;