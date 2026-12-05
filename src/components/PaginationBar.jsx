export function PaginationBar({ page, pageCount, onPage }) {
  const total = Math.max(pageCount, 1);
  const pages = [];
  for (let number = 1; number <= total; number += 1) {
    pages.push(number);
  }

  return (
    <nav className="pager" aria-label="Pages">
      <button type="button" className="step" onClick={() => onPage(page - 1)} disabled={page <= 1}>
        Previous
      </button>
      {pages.map((number) => (
        <button
          key={number}
          type="button"
          className={number === page ? "step is-on" : "step"}
          onClick={() => onPage(number)}
        >
          {number}
        </button>
      ))}
      <button type="button" className="step" onClick={() => onPage(page + 1)} disabled={page >= total}>
        Next
      </button>
    </nav>
  );
}
