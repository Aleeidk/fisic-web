import { ContactSender } from "../../domain/contact/ContactSender.js";
import { DomainError } from "../../domain/errors/DomainError.js";

export class FormspreeContactSender extends ContactSender {
  constructor(env = import.meta.env) {
    super();
    this.formId = env?.VITE_FORMSPREE_FORM_ID || "";
  }

  isConfigured() {
    return typeof this.formId === "string" && this.formId.trim() !== "";
  }

  async send(message) {
    if (!this.isConfigured()) {
      throw new DomainError(
        "not-configured",
        "El formulario de contacto no está configurado."
      );
    }

    try {
      const response = await fetch(`https://formspree.io/f/${this.formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: message.name,
          _replyto: message.email,
          message: message.message,
        }),
      });

      if (!response.ok) {
        throw new DomainError(
          "send-failed",
          "El servicio de contacto rechazó el mensaje."
        );
      }

      return { ok: true };
    } catch (error) {
      if (error instanceof DomainError) {
        throw error;
      }

      throw new DomainError(
        "send-failed",
        "No se pudo contactar con el servicio de mensajes."
      );
    }
  }
}

export default FormspreeContactSender;
