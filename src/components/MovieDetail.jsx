import { Poster } from "./Poster";

export function MovieDetail({ movie, onClose }) {
  if (!movie) return null;

  return (
    <article className="detail">
      <Poster src={movie.imageLarge || movie.image} title={movie.title} />
      <div>
        <p className="eyebrow">Full record</p>
        <h2>{movie.title}</h2>
        <p className="quiet">
          {movie.year} · {movie.runtime} · {movie.status} · {movie.language}
        </p>
        {/* ERROR: movie.genres may be undefined or null from incomplete API data, so join() can crash.
            Fix: render (movie.genres ?? []).join(", "). */}
        <p className="quiet">{movie.genres.join(", ") || "No genres"} · Rating {movie.rating}</p>
        <p className="full-summary">{movie.summary || "No description was provided."}</p>
        <button type="button" className="step" onClick={onClose}>
          Close
        </button>
      </div>
    </article>
  );
}
