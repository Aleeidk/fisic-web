import { DomainError } from "../errors/DomainError.js";

export class CalculationRecord {
  constructor({ id = null, calculatorId, label, result, createdAt = null }) {
    this.id = id;
    this.calculatorId = calculatorId;
    this.label = typeof label === "string" ? label.trim() : "";
    this.result = result === undefined || result === null ? "" : String(result);
    this.createdAt = createdAt || new Date().toISOString();

    if (!this.calculatorId) {
      throw new DomainError("record-without-calculator", "El cálculo no tiene calculadora asociada.");
    }

    if (!this.label) {
      throw new DomainError("record-without-label", "El cálculo no tiene descripción.");
    }
  }
}

export default CalculationRecord;
