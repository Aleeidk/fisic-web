import React from "react";
import { Card } from "@material-tailwind/react";
import ReactPlayer from "react-player";

export function CardLearningVideo1() {
  const googleDriveVideoUrl = `https://www.googleapis.com/drive/v3/files/1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s?alt=media&key=${import.meta.env.VITE_GOOGLE_DRIVE_API_KEY}`;

  return (
    <Card className="w-full overflow-hidden shadow-none bg-black mb-6">
      <div className="relative" style={{ paddingTop: '56.25%' /* 16:9 Aspect Ratio */ }}>
        <ReactPlayer
          className="absolute top-0 left-0"
          url={googleDriveVideoUrl}
          controls
          width="100%"
          height="100%"
        />
      </div>
    </Card>
  );
}
