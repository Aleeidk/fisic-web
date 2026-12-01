import { DomainError } from "../errors/DomainError.js";

export const COMMENT_MAX_LENGTH = 500;

export class Comment {
  constructor({ id = null, authorName, avatarUrl = "", text, createdAt = null }) {
    this.id = id;
    this.authorName = typeof authorName === "string" ? authorName.trim() : "";
    this.avatarUrl = typeof avatarUrl === "string" ? avatarUrl : "";
    this.text = typeof text === "string" ? text.trim() : "";
    this.createdAt = createdAt;

    this.validate();
  }

  validate() {
    if (!this.text) {
      throw new DomainError("comment-empty", "El comentario no puede estar vacío.");
    }

    if (this.text.length > COMMENT_MAX_LENGTH) {
      throw new DomainError(
        "comment-too-long",
        `El comentario no puede superar los ${COMMENT_MAX_LENGTH} caracteres.`
      );
    }
  }
}

export default Comment;
