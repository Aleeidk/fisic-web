import { SearchIndex } from "../../domain/catalog/SearchIndex.js";

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export class SearchContent {
  constructor({ index = SearchIndex } = {}) {
    this.index = index;
  }

  execute(query) {
    const term = normalize(query).trim();

    if (!term) {
      return [];
    }

    return this.index
      .filter((entry) => {
        const haystack = [entry.title, ...(entry.keywords || [])].map(normalize).join(" ");
        return haystack.includes(term);
      })
      .slice(0, 10);
  }
}

export default SearchContent;
