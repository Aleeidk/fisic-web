import { useCallback, useState } from "react";
import { container } from "../../composition/container.js";

export function useSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const search = useCallback((value) => {
    setQuery(value);
    setResults(container.searchContent.execute(value));
  }, []);

  const clear = useCallback(() => {
    setQuery("");
    setResults([]);
  }, []);

  return { query, results, search, clear };
}

export default useSearch;
