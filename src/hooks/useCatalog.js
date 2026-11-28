import { useEffect, useState } from "react";
import { getCatalog } from "../services/api.js";

let cache;

export function useCatalog() {
  const [state, setState] = useState({ data: null, error: null });
  useEffect(() => {
    let live = true;
    cache ??= getCatalog().catch((e) => { cache = undefined; throw e; });
    cache.then((data) => live && setState({ data, error: null }),
               (error) => live && setState({ data: null, error: error.message }));
    return () => { live = false; };
  }, []);
  return state;
}
