import { UserProfile } from "../../domain/profile/UserProfile.js";

export class UpdateUserProfile {
  constructor({ userProfileRepository }) {
    this.userProfileRepository = userProfileRepository;
  }

  async execute({ uid, email, displayName }) {
    const profile = new UserProfile({ uid, email, displayName });
    return this.userProfileRepository.save(profile);
  }
}

export default UpdateUserProfile;
