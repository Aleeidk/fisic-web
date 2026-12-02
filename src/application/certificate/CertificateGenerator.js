export class CertificateGenerator {
  generateCode() {
    const timestamp = Date.now().toString(36);
    const random = Math.random().toString(36).substr(2, 6);
    return `cert-${timestamp}-${random}`;
  }

  generateCertificateData({ examAttempt, userName, uid }) {
    const code = this.generateCode();
    const date = new Date().toISOString();
    const grade = examAttempt.grade;

    return {
      code,
      uid: uid || null,
      name: userName || "Usuario",
      date,
      grade: grade.score,
      required: grade.required,
      passed: grade.passed,
    };
  }
}

export default CertificateGenerator;
