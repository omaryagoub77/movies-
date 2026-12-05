export function CategoryStats({ movies }) {
  const counts = {};

  if (Array.isArray(movies)) {
    movies.forEach((movie) => {
      if (!Array.isArray(movie.genres)) return;
      movie.genres.forEach((genre) => {
        if (!genre) return;
        counts[genre] = (counts[genre] || 0) + 1;
      });
    });
  }

  const genres = Object.entries(counts).sort(([first], [second]) =>
    first.localeCompare(second)
  );

  if (genres.length === 0) {
    return <p className="quiet">Genre counts show up here after the shows load.</p>;
  }

  return (
    <div className="sorts" aria-label="Genre counts">
      {genres.map(([genre, count]) => (
        <span className="chip" key={genre}>
          {genre} {count}
        </span>
      ))}
    </div>
  );
}
