import { DomainError } from "../errors/DomainError.js";

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export class ContactMessage {
  constructor({ name, email, message }) {
    this.name = typeof name === "string" ? name.trim() : "";
    this.email = typeof email === "string" ? email.trim() : "";
    this.message = typeof message === "string" ? message.trim() : "";

    this.validate();
  }

  validate() {
    if (!this.name) {
      throw new DomainError("contact-name-empty", "El nombre es obligatorio.");
    }

    if (!EMAIL_PATTERN.test(this.email)) {
      throw new DomainError("contact-invalid-email", "El correo electrónico no es válido.");
    }

    if (!this.message) {
      throw new DomainError("contact-message-empty", "El mensaje no puede estar vacío.");
    }
  }
}

export default ContactMessage;
