import { learningPath } from "../../domain/learningPath/index.js";

export class GetLearningPath {
  execute() {
    return learningPath;
  }
}

export default GetLearningPath;