import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";
import { container } from "../composition/container.js";

export function LessonVideo({ fileId }) {
  const videoUrl = container.driveVideoService.getVideoUrl(fileId);

  if (!videoUrl) {
    return (
      <Card className="w-full overflow-hidden shadow-none bg-gray-100 mb-4 mt-2">
        <div className="flex items-center justify-center min-h-[220px] p-8 text-center">
          <p className="text-gray-700 font-medium">Video no disponible por el momento.</p>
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
