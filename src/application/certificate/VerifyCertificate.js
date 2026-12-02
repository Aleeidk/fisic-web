import { CertificateRepository } from "../../infrastructure/certificates/CertificateRepository.js";

export class VerifyCertificate {
  constructor({ certificateRepository } = {}) {
    this.certificateRepository = certificateRepository || new CertificateRepository();
  }

  async execute({ code }) {
    const certificate = await this.certificateRepository.findByCode(code);

    if (!certificate) {
      return {
        exists: false,
        code,
        name: null,
        date: null,
        grade: null,
        required: null,
        valid: false,
      };
    }

    return {
      exists: true,
      code: certificate.code,
      name: certificate.name || certificate.uid || "Usuario",
      date: certificate.date,
      grade: certificate.grade,
      required: certificate.required ?? null,
      valid: true,
    };
  }
}

export default VerifyCertificate;
