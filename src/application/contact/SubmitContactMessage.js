import { ContactMessage } from "../../domain/contact/ContactMessage.js";

export class SubmitContactMessage {
  constructor({ contactSender }) {
    this.contactSender = contactSender;
  }

  isConfigured() {
    return this.contactSender.isConfigured();
  }

  async execute({ name, email, message }) {
    const contactMessage = new ContactMessage({ name, email, message });
    const response = await this.contactSender.send(contactMessage);

    if (!response || response.ok !== true) {
      const error = new Error("No se pudo enviar el mensaje de contacto.");
      error.code = "contact-send-failed";
      throw error;
    }

    return { ok: true };
  }
}

export default SubmitContactMessage;
