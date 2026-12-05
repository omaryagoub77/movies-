export function Poster({ src, title }) {
  if (!src) {
    const safeTitle = typeof title === "string" && title ? title : "?";
    return <span className="poster poster-empty">{safeTitle.slice(0, 1)}</span>;
  }

  return <img className="poster" src={src} alt="" />;
}
