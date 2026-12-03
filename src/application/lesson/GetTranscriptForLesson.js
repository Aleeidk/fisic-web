export class GetTranscriptForLesson {
  constructor({ transcriptRepository }) {
    this.transcriptRepository = transcriptRepository;
  }

  execute(lessonId) {
    return this.transcriptRepository.getTranscript(lessonId);
  }
}

export default GetTranscriptForLesson;
