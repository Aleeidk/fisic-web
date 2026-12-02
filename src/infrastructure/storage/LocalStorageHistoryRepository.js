import { HistoryRepository } from "../../domain/history/HistoryRepository.js";

const PREFIX = "fisic-web:history:";

const getDefaultStorage = () => {
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      return window.localStorage;
    }
  } catch (_error) {
    // Acceso a localStorage bloqueado (modo privado, etc.)
  }
  return null;
};

export class LocalStorageHistoryRepository extends HistoryRepository {
  constructor(storage = getDefaultStorage(), prefix = PREFIX) {
    super();
    this.storage = storage;
    this.prefix = prefix;
    this.memory = {};
  }

  key(calculatorId) {
    return `${this.prefix}${calculatorId}`;
  }

  read(calculatorId) {
    const key = this.key(calculatorId);

    if (!this.storage) {
      return this.memory[key] || [];
    }

    try {
      const raw = this.storage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_error) {
      return [];
    }
  }

  write(calculatorId, records) {
    const key = this.key(calculatorId);

    if (!this.storage) {
      this.memory[key] = records;
      return;
    }

    this.storage.setItem(key, JSON.stringify(records));
  }

  async list(calculatorId) {
    return this.read(calculatorId);
  }

  async add(record) {
    const records = this.read(record.calculatorId);
    const stored = {
      id: record.id || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      calculatorId: record.calculatorId,
      label: record.label,
      result: record.result,
      createdAt: record.createdAt || new Date().toISOString(),
    };

    this.write(record.calculatorId, [...records, stored]);
    return stored;
  }

  async clear(calculatorId) {
    this.write(calculatorId, []);
    return true;
  }
}

export default LocalStorageHistoryRepository;
