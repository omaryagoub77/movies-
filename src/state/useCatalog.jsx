import { useEffect, useState } from "react";
import { loadCatalog } from "./loadCatalog";

export function useCatalog() {
  const [products, setProducts] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    loadCatalog(controller.signal)
      .then((catalog) => {
        setProducts(catalog);
        setError("");
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") {
          setProducts([]);
          setError(requestError instanceof Error ? requestError.message : "Could not load shows.");
        }
      });

    return () => controller.abort();
  }, []);

  return { products, setProducts, error, setError };
}
