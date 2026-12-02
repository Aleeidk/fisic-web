import { CertificateGenerator } from "../../application/certificate/CertificateGenerator.js";
import { DomainError } from "../../domain/errors/DomainError.js";

export class GenerateCertificate {
  execute({ attempt, userName, uid }) {
    if (!attempt || !attempt.grade || !attempt.grade.passed) {
      throw new DomainError(
        "exam-not-passed",
        "No se puede generar el certificado: el examen no fue aprobado."
      );
    }

    const generator = new CertificateGenerator();
    return generator.generateCertificateData({ examAttempt: attempt, userName, uid });
  }
}

export default GenerateCertificate;
