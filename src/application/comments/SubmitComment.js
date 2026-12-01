import { Comment } from "../../domain/comments/Comment.js";

export class SubmitComment {
  constructor({ commentRepository }) {
    this.commentRepository = commentRepository;
  }

  async execute({ authorName, avatarUrl, text }) {
    const comment = new Comment({
      authorName,
      avatarUrl,
      text,
      createdAt: new Date().toISOString(),
    });

    return this.commentRepository.add(comment);
  }
}

export default SubmitComment;
