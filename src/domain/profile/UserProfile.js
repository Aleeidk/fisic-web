import { DomainError } from "../errors/DomainError.js";

export class UserProfile {
  constructor({ uid, email, displayName = "" }) {
    this.uid = uid;
    this.email = email;
    this.displayName = typeof displayName === "string" ? displayName.trim() : "";

    if (!this.uid) {
      throw new DomainError("profile-without-uid", "El perfil no tiene identificador.");
    }
  }
}

export default UserProfile;
