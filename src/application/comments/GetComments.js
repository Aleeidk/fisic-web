export class GetComments {
  constructor({ commentRepository }) {
    this.commentRepository = commentRepository;
  }

  async execute() {
    return this.commentRepository.list();
  }
}

export default GetComments;
