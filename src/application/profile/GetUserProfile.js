export class GetUserProfile {
  constructor({ userProfileRepository }) {
    this.userProfileRepository = userProfileRepository;
  }

  async execute(uid) {
    if (!uid) {
      return null;
    }

    return this.userProfileRepository.get(uid);
  }
}

export default GetUserProfile;
