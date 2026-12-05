import { useEffect, useState } from "react";

export function EditDialog({ movie, onClose, setMovies, setError }) {
  const [draft, setDraft] = useState({ title: "", rating: "", summary: "" });
  const [draftMovieId, setDraftMovieId] = useState(null);

  useEffect(() => {
    if (!movie) return;
    setDraft({
      title: movie.title,
      rating: movie.rating === "—" ? "" : String(movie.rating),
      summary: movie.summary,
    });
    setDraftMovieId(movie.id);
  }, [movie]);

  if (!movie) return null;

  function updateField(event) {
    const { name, value } = event.target;
    setDraft((current) => ({ ...current, [name]: value }));
  }

  const isDirty =
    draftMovieId === movie.id &&
    (draft.title !== movie.title ||
      draft.rating !== (movie.rating === "—" ? "" : String(movie.rating)) ||
      draft.summary !== movie.summary);

  function saveMovie(event) {
    event.preventDefault();
    const title = draft.title.trim();
    if (!title) {
      setError("Enter a title before saving the show.");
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

    setMovies((current) =>
      (Array.isArray(current) ? current : []).map((item) =>
        item.id === movie.id
          ? {
              ...item,
              title,
              rating: numericRating,
              summary: draft.summary.trim(),
            }
          : item
      )
    );
    setError("");
    onClose();
  }

  return (
    <div className="dialog-back" role="presentation" onClick={onClose}>
      <form
        className="dialog"
        role="dialog"
        aria-label="Edit show"
        onClick={(event) => event.stopPropagation()}
        onSubmit={saveMovie}
      >
        <p className="eyebrow">Update</p>
        <h2>{movie.title}</h2>
        <label>
          Title
          <input name="title" value={draft.title} onChange={updateField} required />
        </label>
        <label>
          Rating
          <input name="rating" value={draft.rating} onChange={updateField} inputMode="decimal" />
        </label>
        <label>
          Description
          <input name="summary" value={draft.summary} onChange={updateField} />
        </label>
        <div className="dialog-actions">
          <button className={`submit-button${isDirty ? " is-ready" : ""}`} type="submit">
            Save
          </button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
