import { Poster } from "./Poster";

export function MovieRow({ movie, onEdit, onOpen }) {
  const genres = Array.isArray(movie.genres) ? movie.genres.join(", ") : "";
  const summary = typeof movie.summary === "string" ? movie.summary : "";
  const preview = summary.length > 140 ? `${summary.slice(0, 140)}…` : summary;

  return (
    <tr>
      <td>
        <Poster src={movie.image} title={movie.title} />
      </td>
      <td>
        <button type="button" className="title-button" onClick={() => onOpen(movie)}>
          {movie.title}
        </button>
        <p className="summary">{preview}</p>
      </td>
      <td className="year">{movie.year}</td>
      <td>{genres || "—"}</td>
      <td className="rating">{movie.rating}</td>
      <td>
        <button type="button" className="text-button" onClick={() => onEdit(movie)}>
          Edit
        </button>
      </td>
    </tr>
  );
}
