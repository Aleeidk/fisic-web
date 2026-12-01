/**
 * Puerto de persistencia del perfil de usuario.
 */
export class UserProfileRepository {
  async get(_uid) {
    throw new Error("UserProfileRepository.get() no implementado");
  }

  async save(_profile) {
    throw new Error("UserProfileRepository.save() no implementado");
  }
}

export default UserProfileRepository;
