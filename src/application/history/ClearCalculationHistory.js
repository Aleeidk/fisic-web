export class ClearCalculationHistory {
  constructor({ historyRepository }) {
    this.historyRepository = historyRepository;
  }

  async execute(calculatorId) {
    return this.historyRepository.clear(calculatorId);
  }
}

export default ClearCalculationHistory;
