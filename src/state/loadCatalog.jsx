function stripHtml(value) {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

export async function loadCatalog(signal) {
  const response = await fetch("https://api.tvmaze.com/shows?page=0", { signal });

  if (!response.ok) {
    throw new Error(`Could not load shows (HTTP ${response.status}).`);
  }

  const shows = await response.json();
  if (!Array.isArray(shows)) {
    throw new Error("The show API returned an unexpected response.");
  }

  return shows.slice(0, 100).map((show) => ({
    id: String(show.id),
    title: show.name || "Untitled show",
    year: show.premiered ? String(show.premiered).slice(0, 4) : "—",
    genres: Array.isArray(show.genres) ? show.genres : [],
    rating: typeof show.rating?.average === "number" ? show.rating.average : "—",
    image: show.image?.medium || "",
    imageLarge: show.image?.original || show.image?.medium || "",
    summary: stripHtml(show.summary),
    runtime: show.runtime ? `${show.runtime} min` : show.averageRuntime ? `${show.averageRuntime} min` : "—",
    status: show.status || "—",
    language: show.language || "—",
  }));
}
