import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";
import { container } from "../composition/container.js";

export function LessonVideo({ fileId }) {
  const videoUrl = container.driveVideoService.getVideoUrl(fileId);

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
          className="absolute top-0 left-0"
          url={videoUrl}
          controls
          width="100%"
          height="100%"
        />
      </div>
    </Card>
  );
}

export default LessonVideo;
