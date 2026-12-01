/**
 * Puerto de envío de mensajes de contacto.
 * Implementaciones: send(message) -> { ok: true } o lanza DomainError.
 */
export class ContactSender {
  async send(_message) {
    throw new Error("ContactSender.send() no implementado");
  }

  isConfigured() {
    return false;
  }
}

export default ContactSender;
