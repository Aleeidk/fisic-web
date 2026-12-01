import { LessonVideo } from "./LessonVideo.jsx";

const CARD_LEARNING_VIDEO_FILE_ID = "1ZYqyMeUb4rnTGKHepRYbkWzKLl0Lcg2s";

export function CardLearningVideo1() {
  return (
    <div className="mb-6">
      <LessonVideo fileId={CARD_LEARNING_VIDEO_FILE_ID} />
    </div>
  );
}

export default CardLearningVideo1;
