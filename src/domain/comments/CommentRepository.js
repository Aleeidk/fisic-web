/**
 * Puerto de persistencia de comentarios. La infraestructura lo implementa.
 */
export class CommentRepository {
  async list() {
    throw new Error("CommentRepository.list() no implementado");
  }

  async add(_comment) {
    throw new Error("CommentRepository.add() no implementado");
  }
}

export default CommentRepository;
