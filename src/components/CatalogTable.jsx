import { MovieRow } from "./MovieRow";
import { TableHead } from "./TableHead";

export function CatalogTable({ rows, onEdit, onOpen }) {
  const list = Array.isArray(rows) ? rows : [];

  return (
    <div className="table-wrap">
      <table>
        <TableHead />
        <tbody>
          {list.map((movie) => (
            <MovieRow
              key={movie.id}
              movie={movie}
              onEdit={onEdit}
              onOpen={onOpen}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
