/**
 * Puerto de persistencia del historial de cálculos, por calculadora.
 */
export class HistoryRepository {
  async list(_calculatorId) {
    throw new Error("HistoryRepository.list() no implementado");
  }

  async add(_record) {
    throw new Error("HistoryRepository.add() no implementado");
  }

  async clear(_calculatorId) {
    throw new Error("HistoryRepository.clear() no implementado");
  }
}

export default HistoryRepository;
