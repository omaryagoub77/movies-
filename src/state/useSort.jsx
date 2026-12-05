import { useState } from "react";

export function useSort(items) {
  const [key, setKey] = useState("title");
  const list = Array.isArray(items) ? items : [];
  const sorted = [...list].sort((first, second) => {
    if (first.isUserAdded !== second.isUserAdded) {
      return first.isUserAdded ? -1 : 1;
    }
    if (first.isUserAdded && second.isUserAdded) {
      return second.addedAt - first.addedAt;
    }
    if (key === "rating") {
      const firstRating = typeof first.rating === "number" ? first.rating : -1;
      const secondRating = typeof second.rating === "number" ? second.rating : -1;
      return secondRating - firstRating || String(first.title).localeCompare(String(second.title));
    }
    return String(first.title).localeCompare(String(second.title));
  });

  return { sorted, key, choose: setKey };
}
