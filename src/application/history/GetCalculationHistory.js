export class GetCalculationHistory {
  constructor({ historyRepository }) {
    this.historyRepository = historyRepository;
  }

  async execute(calculatorId) {
    return this.historyRepository.list(calculatorId);
  }
}

export default GetCalculationHistory;
