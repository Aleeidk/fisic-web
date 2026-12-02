export class GetUserProgress {
  constructor({ lessonProgressRepository }) {
    this.lessonProgressRepository = lessonProgressRepository;
  }

  async execute() {
    const progress = await this.lessonProgressRepository.list();

    const completedLessonIds = progress
      .filter((entry) => entry.completed)
      .map((entry) => entry.lessonId);

    const lastVisited = progress.reduce((latest, entry) => {
      const latestVisitedAt = latest ? latest.lastVisitedAt || "" : "";
      const entryVisitedAt = entry.lastVisitedAt || "";

      if (!latest || entryVisitedAt > latestVisitedAt) {
        return entry;
      }

      return latest;
    }, null);

    return {
      progress,
      completedLessonIds,
      lastVisitedLessonId: lastVisited ? lastVisited.lessonId : null,
    };
  }
}

export default GetUserProgress;
