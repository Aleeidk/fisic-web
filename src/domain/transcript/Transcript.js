export class TranscriptSegment {
  constructor(start, end, text) {
    this.start = start;
    this.end = end;
    this.text = text;
  }
}

export class Transcript {
  constructor(lessonId, segments) {
    this.lessonId = lessonId;
    this.segments = segments;
  }
}