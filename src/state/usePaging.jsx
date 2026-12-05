import { useEffect, useState } from "react";
import { PAGE_SIZE } from "../content/pageSize";

export function usePaging(items) {
  const [page, setPage] = useState(1);
  const list = Array.isArray(items) ? items : [];
  const pageCount = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const start = (safePage - 1) * PAGE_SIZE;
  const rows = list.slice(start, start + PAGE_SIZE);

  useEffect(() => {
    if (page !== safePage) setPage(safePage);
  }, [page, safePage]);

  return {
    page: safePage,
    setPage,
    pageCount,
    rows,
  };
}
