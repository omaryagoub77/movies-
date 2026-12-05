import { useState } from "react";

const EMPTY = {
  title: "",
  year: "",
  genres: "",
  rating: "",
  image: "",
  summary: "",
};

export function MovieForm({ setMovies, setError, onAdded }) {
  const [draft, setDraft] = useState(EMPTY);

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  const isDirty = Object.values(draft).some((value) => value !== "");

  function addMovie(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError("Enter a title before adding a show.");
      return;
    }

    const rating = draft.rating.trim();
    const numericRating = rating === "" ? "—" : Number(rating);
    if (
      numericRating !== "—" &&
      (!Number.isFinite(numericRating) || numericRating < 0 || numericRating > 10)
    ) {
      setError("Enter a rating between 0 and 10.");
      return;
    }

    const movie = {
      id: `custom-${Date.now()}`,
      title,
      year: draft.year.trim() || "—",
      genres: draft.genres
        .split(",")
        .map((genre) => genre.trim())
        .filter(Boolean),
      rating: numericRating,
      image: draft.image.trim(),
      imageLarge: draft.image.trim(),
      summary: draft.summary.trim(),
      runtime: "—",
      status: "Added",
      language: "—",
      isUserAdded: true,
      addedAt: Date.now(),
    };

    setMovies((current) => [movie, ...(Array.isArray(current) ? current : [])]);
    setError("");
    setDraft(EMPTY);
    if (onAdded) onAdded();
  }

  return (
    <form className="panel" onSubmit={addMovie}>
      <p className="eyebrow">Add</p>
      <h2>New show</h2>
      <label>
        Title
        <input name="title" value={draft.title} onChange={updateField} required />
      </label>
      <label>
        Year
        <input name="year" value={draft.year} onChange={updateField} />
      </label>
      <label>
        Genres
        <input name="genres" value={draft.genres} onChange={updateField} placeholder="Drama, Crime" />
      </label>
      <label>
        Rating
        <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
      </label>
      <label>
        Poster URL
        <input name="image" value={draft.image} onChange={updateField} />
      </label>
      <label>
        Description
        <input name="summary" value={draft.summary} onChange={updateField} />
      </label>
      <button className={`submit-button${isDirty ? " is-ready" : ""}`} type="submit">
        Add show
      </button>
    </form>
  );
}
