import { CalculationRecord } from "../../domain/history/CalculationRecord.js";

export class RecordCalculation {
  constructor({ historyRepository }) {
    this.historyRepository = historyRepository;
  }

  async execute({ calculatorId, label, result }) {
    const record = new CalculationRecord({ calculatorId, label, result });
    return this.historyRepository.add(record);
  }
}

export default RecordCalculation;
