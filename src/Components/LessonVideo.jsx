import { useRef, useState } from "react";
import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";
import { useTranscript } from "../presentation/hooks/useTranscript.js";
import { container } from "../composition/container.js";

export function LessonVideo({ fileId, lessonId }) {
  const videoUrl = container.driveVideoService.getVideoUrl(fileId);

  // Always call hooks at the top level - Rule of Hooks
  const { transcript, setCurrentTime } = useTranscript(lessonId);
  const playerRef = useRef(null);

  const playbackRates = [0.5, 0.75, 1, 1.25, 1.5, 2];
  const [rateIndex, setRateIndex] = useState(2);

  const handlePlaybackRateChange = (rate) => {
    const index = playbackRates.indexOf(rate);
    if (index !== -1) setRateIndex(index);
    // La velocidad se aplica con la prop playbackRate; el método
    // imperativo solo existe en algunas versiones del reproductor.
    playerRef.current?.setPlaybackRate?.(rate);
  };

  const handleSeekBackward = () => {
    if (transcript?.segments && transcript.segments.length > 0) {
      const current = transcript.currentSegmentIndex;
      const start = transcript.segments[current]?.start || 0;
      const newTime = Math.max(0, start - 10);
      playerRef.current?.seekTo(newTime);
    } else {
      playerRef.current?.seekTo(Math.max(0, (playerRef.current?.getCurrentTime() || 0) - 10));
    }
  };

  const handleSeekForward = () => {
    if (transcript?.segments && transcript.segments.length > 0) {
      const current = transcript.currentSegmentIndex;
      const end = transcript.segments[current]?.end || 0;
      const newTime = end + 10;
      playerRef.current?.seekTo(newTime);
    } else {
      playerRef.current?.seekTo((playerRef.current?.getCurrentTime() || 0) + 10);
    }
  };

  const handleSegmentClick = (start) => {
    playerRef.current?.seekTo(start);
  };

  const handleTimeUpdate = () => {
    const time = playerRef.current?.getCurrentTime() || 0;
    setCurrentTime(time);
  };

  if (!videoUrl) {
    return (
      <Card className="w-full overflow-hidden shadow-none bg-gray-100 mb-4 mt-2">
        <div
          className="relative w-full"
          style={{ paddingTop: "56.25%" /* 16:9 Aspect Ratio */ }}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
            <svg
              className="h-10 w-10 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 6h8a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z"
              />
            </svg>
            <p className="text-gray-700 font-medium">
              Video no disponible por el momento.
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <Card className="w-full overflow-hidden shadow-none bg-black mb-4 mt-2">
      <div className="relative" style={{ paddingTop: "56.25%" /* 16:9 Aspect Ratio */ }}>
        <ReactPlayer
          ref={playerRef}
          className="absolute top-0 left-0"
          url={videoUrl}
          controls
          playbackRate={playbackRates[rateIndex]}
          width="100%"
          height="100%"
          onTimeUpdate={handleTimeUpdate}
        />
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          onClick={handleSeekBackward}
          className="bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 transition"
          title="Retroceder 10 s"
          aria-label="Retroceder 10 s"
        >
          -10s
        </button>

        <button
          onClick={() => {
            const nextIndex = (rateIndex + 1) % playbackRates.length;
            handlePlaybackRateChange(playbackRates[nextIndex]);
          }}
          className="bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 transition"
          title="Cambiar velocidad"
          aria-label="Cambiar velocidad"
        >
          {playbackRates[rateIndex]}x
        </button>

        <button
          onClick={handleSeekForward}
          className="bg-gray-200 text-gray-700 px-2 py-1 rounded hover:bg-gray-300 transition"
          title="Avanzar 10 s"
          aria-label="Avanzar 10 s"
        >
          +10s
        </button>
      </div>

      {transcript?.segments && transcript?.segments.length > 0 ? (
        <div className="mt-4 bg-gray-800 text-white rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm">Transcripción</span>
            <button
              onClick={() => {
                const text = transcript.segments
                  .map((s) => s.text)
                  .join(" ");
                const blob = new Blob([text], { type: "text/plain" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = `${transcript.lessonId}.txt`;
                a.click();
                URL.revokeObjectURL(url);
              }}
              className="text-sm text-blue-400 hover:underline"
            >
              Descargar
            </button>
          </div>
          <div className="flex flex-col gap-1 max-h-24 overflow-y-auto">
            {transcript.segments.map((s, i) => (
              <button
                key={i}
                type="button"
                className={`w-full text-left rounded px-2 py-1 text-xs transition-colors ${
                  i === transcript.currentSegmentIndex
                    ? "bg-blue-600 text-white"
                    : "bg-gray-700 text-white hover:bg-blue-400"
                }`}
                onClick={() => handleSegmentClick(s.start)}
                title={s.text}
              >
                {s.text.substring(0, 60)}{s.text.length > 60 ? "..." : ""}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-4 bg-gray-100 text-gray-600 rounded-lg p-4">
          <span className="text-sm">Transcripción no disponible para esta lección.</span>
        </div>
      )}
    </Card>
  );
}

export default LessonVideo;
